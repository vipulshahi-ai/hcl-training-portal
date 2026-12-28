export type AttendanceExport = {
  campus: string;
  dates: string[];
  column_labels?: string[];
  rows: {name: string; hcl_id: string; statuses: string[]; penalty?: number}[];
};

export async function attendanceWorkbook(data: AttendanceExport) {
  const {default: writeExcelFile} = await import('write-excel-file/universal-single-thread');
  const headers = ['Name', 'HCL ID', ...(data.column_labels||data.dates.map(date => date.split('-').reverse().join('-')))];
  // Only shown when faculty has applied a penalty, so other downloads keep their layout.
  const penalties=data.rows.some(row=>row.penalty);
  if(penalties)headers.push('Classes deducted');
  const rows=[headers,...data.rows.map(row=>[row.name,row.hcl_id,...row.statuses,...(penalties?[row.penalty?String(row.penalty):'']:[])])].map((row,index)=>row.map((value,column)=>({
    type: String, value, fontFamily:'Open Sans',fontSize:11,
    fontWeight:index===0?'bold' as const:undefined,
    color:index===0?'#FFFFFF':'#172F35',align:column>1?'center' as const:'left' as const,
    backgroundColor:index===0?'#B0322C':value==='Present'?'#E5F3EB':value==='Absent'?'#FCE9E8':undefined,
  })));
  return writeExcelFile(rows,{sheet:`${data.campus} Attendance`,stickyRowsCount:1,stickyColumnsCount:2,
    autoFilter:{from:{row:1,column:1},to:{row:rows.length,column:headers.length}},
    columns:headers.map((value,index)=>({width:index===0?32:index===1?23:value.length>20?40:16}))}).toBlob();
}

export async function downloadAttendanceWorkbook(data: AttendanceExport) {
  const file = await attendanceWorkbook(data);
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${data.campus}_Attendance.xlsx`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
