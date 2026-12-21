"""Create/update six course trackers. Dry run by default; use --apply to write.

Requires GitHub CLI signed in as the organization owner with project scope.
Only public repository issues and PRs enter these public boards.
Existing item statuses stay unchanged, except closed issues/merged PRs become Done.
"""
import argparse
import json
import subprocess
from pathlib import Path

ORG = 'gu-code-dev'
PROJECTS = [('kisanmandi', 'KisanMandi'), ('parkeasy', 'ParkEasy'),
            ('greencycle', 'GreenCycle'), ('hireflow', 'HireFlow'),
            ('gu-space', 'GU Space'), ('newssnap', 'NewsSnap')]
STATUS = [('Todo', 'GRAY'), ('In Progress', 'BLUE'), ('In Review', 'YELLOW'),
          ('Blocked', 'RED'), ('Done', 'GREEN')]


def gh(*args, payload=None):
    command = ['gh', *args]
    if payload is not None:
        command += ['--input', '-']
    result = subprocess.run(command, input=json.dumps(payload) if payload is not None else None,
                            text=True, encoding='utf-8', capture_output=True)
    if result.returncode:
        raise RuntimeError(result.stderr.strip() or result.stdout.strip())
    return json.loads(result.stdout)


def gql(query, **variables):
    response = gh('api', 'graphql', payload={'query': query, 'variables': variables})
    if response.get('errors'):
        raise RuntimeError(json.dumps(response['errors']))
    return response['data']


def connection(query, variables, select):
    output, cursor = [], None
    while True:
        result = select(gql(query, **variables, after=cursor))
        output.extend(result['nodes'])
        if not result['pageInfo']['hasNextPage']:
            return output
        cursor = result['pageInfo']['endCursor']


def fields(project):
    return gql('query($id:ID!){node(id:$id){... on ProjectV2{fields(first:100){nodes{'
               '... on ProjectV2Field{id name} ... on ProjectV2SingleSelectField{id name options{id name color description}}'
               '}}}}}', id=project)['node']['fields']['nodes']


def set_field(project, item, field, option):
    gql('mutation($input:UpdateProjectV2ItemFieldValueInput!){updateProjectV2ItemFieldValue(input:$input){projectV2Item{id}}}',
        input={'projectId': project, 'itemId': item, 'fieldId': field,
               'value': {'singleSelectOptionId': option}})


def mutation_batches(operations):
    """Batch independent mutations; GitHub executes their fields in order."""
    output = []
    for start in range(0, len(operations), 20):
        group = operations[start:start + 20]
        declarations, selections, variables = [], [], {}
        for index, (name, input_type, value, selection) in enumerate(group):
            declarations.append(f'$v{index}:{input_type}!')
            selections.append(f'm{index}:{name}(input:$v{index}){{{selection}}}')
            variables[f'v{index}'] = value
        result = gql('mutation(' + ','.join(declarations) + '){' + ' '.join(selections) + '}', **variables)
        output.extend(result[f'm{i}'] for i in range(len(group)))
    return output


def run(apply):
    organization = gql('query($org:String!){organization(login:$org){id team(slug:"faculty"){id}}}', org=ORG)['organization']
    projects = connection('query($org:String!,$after:String){organization(login:$org){projectsV2(first:100,after:$after){nodes{id title url closed} pageInfo{hasNextPage endCursor}}}}',
                          {'org': ORG}, lambda d: d['organization']['projectsV2'])
    ledger = []
    for slug, title in PROJECTS:
        board_title = title + ' · Project tracker'
        matches = [p for p in projects if p['title'] == board_title and not p['closed']]
        if len(matches) > 1:
            raise RuntimeError(f'Multiple active boards named {board_title}; resolve manually.')
        board = matches[0] if matches else None
        repos = []
        for pod in ['a', 'b']:
            name = slug + '-pod-' + pod
            repo = gh('api', f'repos/{ORG}/{name}')
            if repo['private']:
                raise RuntimeError('Refuse to copy a private repository into a public tracker.')
            issues = gh('api', '--paginate', '--slurp', f'repos/{ORG}/{name}/issues?state=all&per_page=100')
            repos.append((pod, repo, [i for page in issues for i in page]))
        if not apply:
            print(json.dumps({'project': title, 'board': board['url'] if board else 'Will create',
                              'repositories': [r['full_name'] for _, r, _ in repos],
                              'items': sum(len(items) for _, _, items in repos)}))
            continue
        if not board:
            board = gql('mutation($input:CreateProjectV2Input!){createProjectV2(input:$input){projectV2{id title url}}}',
                        input={'ownerId': organization['id'], 'title': board_title})['createProjectV2']['projectV2']
        pid = board['id']
        readme = (f'# {title}\n\nPod A and Pod B use this tracker.\n\n'
                  '- Pick an issue from your own pod repository.\n- Read the expected work before coding.\n'
                  '- Set Todo → In Progress when you start.\n- Create a branch from dev.\n'
                  '- Push your changes and open a PR into dev.\n- Set In Review and request faculty review.\n'
                  '- Use Blocked when you need help. Explain the problem in the issue.\n'
                  '- Set Done after the reviewer confirms the full issue requirements.\n\n'
                  'A small README practice PR does not complete all of Issue 1. '
                  'A PR with Refs #1 links the issue without closing it.\n\n'
                  'Refresh: the portal administration sync script adds new public issues/PRs. '
                  'This board does not promise automatic import of future items. '
                  'The script preserves manual statuses; closed issues and merged PRs become Done.')
        gql('mutation($input:UpdateProjectV2Input!){updateProjectV2(input:$input){projectV2{id}}}',
            input={'projectId': pid, 'public': True, 'shortDescription': 'Issues, pull requests and reviews for Pod A and Pod B.', 'readme': readme})
        fs = fields(pid)
        status = next(f for f in fs if f.get('name') == 'Status')
        existing = {o['name']: o for o in status['options']}
        desired = list(status['options'])
        for name, color in STATUS:
            if name not in existing:
                desired.append({'name': name, 'color': color, 'description': ''})
        if len(desired) != len(status['options']):
            gql('mutation($input:UpdateProjectV2FieldInput!){updateProjectV2Field(input:$input){projectV2Field{... on ProjectV2SingleSelectField{id}}}}',
                input={'fieldId': status['id'], 'singleSelectOptions': desired})
        pod_field = next((f for f in fs if f.get('name') == 'Pod'), None)
        if not pod_field:
            gql('mutation($input:CreateProjectV2FieldInput!){createProjectV2Field(input:$input){projectV2Field{... on ProjectV2SingleSelectField{id}}}}',
                input={'projectId': pid, 'name': 'Pod', 'dataType': 'SINGLE_SELECT',
                       'singleSelectOptions': [{'name': 'Pod A', 'color': 'BLUE', 'description': ''}, {'name': 'Pod B', 'color': 'PURPLE', 'description': ''}]})
        fs = fields(pid)
        status = next(f for f in fs if f.get('name') == 'Status')
        pod_field = next(f for f in fs if f.get('name') == 'Pod')
        status_ids = {o['name']: o['id'] for o in status['options']}
        pod_ids = {o['name']: o['id'] for o in pod_field['options']}
        if organization.get('team'):
            gql('mutation($input:UpdateProjectV2CollaboratorsInput!){updateProjectV2Collaborators(input:$input){clientMutationId}}',
                input={'projectId': pid, 'collaborators': [{'teamId': organization['team']['id'], 'role': 'WRITER'}]})
        items = connection('query($id:ID!,$after:String){node(id:$id){... on ProjectV2{items(first:100,after:$after){nodes{id content{... on Issue{id} ... on PullRequest{id}}} pageInfo{hasNextPage endCursor}}}}}',
                           {'id': pid}, lambda d: d['node']['items'])
        known = {i['content']['id']: i['id'] for i in items if i.get('content') and i['content'].get('id')}
        for pod, repo, issues in repos:
            gql('mutation($input:LinkProjectV2ToRepositoryInput!){linkProjectV2ToRepository(input:$input){clientMutationId}}',
                input={'projectId': pid, 'repositoryId': repo['node_id']})
            new_nodes = [issue['node_id'] for issue in issues if issue['node_id'] not in known]
            added = mutation_batches([('addProjectV2ItemById', 'AddProjectV2ItemByIdInput',
                                       {'projectId': pid, 'contentId': node}, 'item{id}') for node in new_nodes])
            for node, result in zip(new_nodes, added):
                known[node] = result['item']['id']
            operations = []
            for issue in issues:
                node = issue['node_id']
                new = node in new_nodes
                item = known[node]
                operations.append(('updateProjectV2ItemFieldValue', 'UpdateProjectV2ItemFieldValueInput',
                                   {'projectId': pid, 'itemId': item, 'fieldId': pod_field['id'],
                                    'value': {'singleSelectOptionId': pod_ids['Pod ' + pod.upper()]}}, 'projectV2Item{id}'))
                is_pr = bool(issue.get('pull_request'))
                done = (not is_pr and issue['state'] == 'closed') or bool(issue.get('pull_request', {}).get('merged_at'))
                if done or new:
                    state = 'Done' if done else 'In Review' if is_pr and issue['state'] == 'open' else 'Todo'
                    operations.append(('updateProjectV2ItemFieldValue', 'UpdateProjectV2ItemFieldValueInput',
                                       {'projectId': pid, 'itemId': item, 'fieldId': status['id'],
                                        'value': {'singleSelectOptionId': status_ids[state]}}, 'projectV2Item{id}'))
            mutation_batches(operations)
        verified = gql('query($id:ID!){node(id:$id){... on ProjectV2{url public items{totalCount} repositories(first:10){nodes{nameWithOwner}}}}}', id=pid)['node']
        ledger.append({'title': title, **verified})
        Path('.private/admin-updates/project-trackers.json').write_text(json.dumps(ledger, indent=2), encoding='utf-8')
        print(json.dumps(ledger[-1]), flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--apply', action='store_true')
    args = parser.parse_args()
    run(args.apply)
