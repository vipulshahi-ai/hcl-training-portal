const githubOrigin = 'https://vipulshahi-ai.github.io';
const googleContent = /^https:\/\/(?:[a-z0-9-]+-)?script\.googleusercontent\.com$/;
const status = document.getElementById('status');
if (window.self !== window.top || location.origin !== githubOrigin) {
  status.textContent = 'Please open the training portal directly using its official GitHub address.';
} else {
  window.addEventListener('message', event => {
    if ((event.origin === 'https://script.google.com' || googleContent.test(event.origin)) &&
        event.data?.type === 'hcl-portal:parent-check' && typeof event.data.nonce === 'string' &&
        event.data.nonce.length <= 100 && event.source) {
      event.source.postMessage({type:'hcl-portal:parent-verified',nonce:event.data.nonce}, {targetOrigin:event.origin});
    }
  });
  fetch('../portal-config.json', {cache:'no-store'}).then(response => {
    if (!response.ok) throw Error(); return response.json();
  }).then(config => {
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec(?:\?authuser=0)?$/.test(config.web_app_url || '')) throw Error();
    const frame = document.createElement('iframe');
    frame.id = 'workspaceFrame'; frame.title = document.body.dataset.mode === 'faculty' ? 'Faculty workspace' : 'Student workspace';
    frame.src = config.web_app_url + (document.body.dataset.mode === 'faculty' ? '&view=faculty' : '');
    frame.allow = 'fullscreen';
    frame.addEventListener('load', () => { status.hidden = true; });
    document.getElementById('workspace').append(frame);
  }).catch(() => { status.textContent = 'The workspace could not be loaded. Refresh the page or contact your instructor.'; });
}
