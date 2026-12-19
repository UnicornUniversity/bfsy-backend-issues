import schema from '../api/validation/add-note-validation.js';
import { validate } from '../api/validation/validate.js';
import { randomUUID } from 'node:crypto';
import { fail } from '../shared/error.js';
import { visible } from './access.js';
export default function execute({store,session,type},{user,token,body,id}){if(!session)fail(401,'UNAUTHENTICATED');user=session.authenticate('Bearer '+(token||'')).user;if(!user||user.role!=='technician')fail(403,'FORBIDDEN');validate(schema,body);return store.transact(tx=>{const record=visible(tx,id,user,type);record.notes.push({id:randomUUID(),issueId:record.id,actorId:user.name,text:body.text,at:new Date().toISOString()});return {status:201,data:record}});}
