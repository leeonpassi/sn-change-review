(function(request,response){
 response.setHeader('Cache-Control','no-store');
 function fail(code,message){response.setStatus(code);response.setBody({message:message})}
 if(!gs.hasRole('x_snc_ai_change.operator'))return fail(403,'Operator role required');
 var data=request.body.data||{},owner=gs.getUserName(),row=new GlideRecord('x_snc_ai_change_case');
 function sources(){
 function display(r,f){return r.isValidField(f)?String(r.getDisplayValue(f)||'—').slice(0,150):'—'}
 function safe(r,f){return String(r.getValue(f)||'').replace(/<[^>]+>/g,' ').replace(/https?:\S+|\S+@\S+|\d{7,}/gi,'[removed]').replace(/\s+/g,' ').slice(0,160)}
 function ref(table,id){var g=new GlideRecordSecure(table);return id&&g.get(id)?g:null}
 var rows=[],g=new GlideRecordSecure('change_request');
 g.addQuery('active',true);g.orderBy('start_date');
 g.orderByDesc('sys_updated_on');g.setLimit(12);g.query();
 while(g.next()){
   var x={id:g.getUniqueValue(),label:display(g,'number'),when:display(g,'sys_updated_on'),status:display(g,'state'),facts:[]};
   function add(name,val){x.facts.push({name:name,value:String(val||'—')})}
   x.title=safe(g,'short_description');add('Start',display(g,'start_date'));add('End',display(g,'end_date'));add('Risk',display(g,'risk'));add('Affected CI',display(g,'cmdb_ci'));add('Implementation',safe(g,'implementation_plan'));add('Backout',safe(g,'backout_plan'));add('Testing',safe(g,'test_plan'));
   rows.push(x);
 }
 return rows;

 }
 if(data.action==='list')return response.setBody({items:sources()});
 if(data.action==='start'){
   var source=sources().filter(function(x){return x.id===data.id})[0];
   if(!source)return fail(404,'Refresh the worklist.');
   delete source.id;
   row.initialize();row.setValue('subject',source.label);row.setValue('evidence',JSON.stringify(source));row.setValue('disposition','Requested');
   var id=row.insert();
   if(!id)return fail(500,'Unable to create review');
   var result=new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({targetRecordId:id,targetTable:'x_snc_ai_change_case',usecaseId:'aa263110d96c5f3a82e81dc19f757cd5',conversationUser:gs.getUserID(),objective:'Inspect and brief the operator about review identifier '+id+'.'});
   if(!result||result.status==='error')return fail(503,'Agent could not start.');
   return response.setBody({id:id,status:result.status});
 }
 if(!/^[a-f0-9]{32}$/.test(data.id)||!row.get(data.id)||row.getValue('sys_created_by')!==owner)return fail(404,'Review unavailable');
 if(data.action==='accept'){
   if(row.getValue('disposition')!=='Ready')return fail(409,'Briefing unavailable');
   row.setValue('disposition','Accepted');row.update();
 }
 response.setBody({state:row.getValue('disposition'),briefing:row.getValue('rationale')||''});
})(request,response);
