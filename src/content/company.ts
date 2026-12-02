/** Company presentation model. Add management names only when provided by the project owner. */
export const companyValues = [
  {title:'A Will to Win',text:'We set clear objectives and work towards them as a team. We address problems directly, learn from setbacks and measure progress by the quality of our work.'},
  {title:'Growth Mindset',text:'We keep learning. Feedback, new evidence and different perspectives help us improve our decisions, develop our skills and raise the standard of our work.'},
  {title:'Everyone is an Owner',text:'We take responsibility for our decisions and follow through on our commitments. Each team member is expected to identify improvements, act with care and own the outcome.'}
];
export const departments = [
  {id:'research',title:'Research & Strategy',text:'Company research, sector analysis and market commentary. Connects financial information with the context investors need to assess a security.'},
  {id:'operations',title:'Trading Operations',text:'Order-workflow oversight, trade reconciliation and operational support. Maintains accurate records and handles transaction exceptions.'},
  {id:'clients',title:'Client Services',text:'Account assistance, platform guidance and service enquiries. Coordinates issue resolution across operations and technology.'},
  {id:'technology',title:'Technology & Security',text:'Platform development, data systems, infrastructure and access controls. Responsible for system maintenance, incident handling and technical resilience.'},
  {id:'finance',title:'Finance & Treasury',text:'Financial planning, budgeting, management reporting and cash oversight. Maintains financial controls and supports resource allocation.'},
  {id:'risk',title:'Risk & Compliance',text:'Risk policies, control reviews and compliance monitoring. Assesses operational exposure and maintains escalation and reporting procedures.'}
];
export const leadership: {role:string;title:string;name:string|null;responsibility:string}[] = [
  {role:'CEO',title:'Chief Executive Officer',name:null,responsibility:'Sets company strategy and business priorities. Oversees leadership, governance and the delivery of company objectives.'},
  {role:'COO',title:'Chief Operating Officer',name:null,responsibility:'Leads day-to-day operations, client service and operating processes. Coordinates execution across departments and monitors service standards.'},
  {role:'CFO',title:'Chief Financial Officer',name:null,responsibility:'Leads financial planning, reporting and treasury oversight. Maintains financial controls, budgets and capital-allocation discipline.'}
];
