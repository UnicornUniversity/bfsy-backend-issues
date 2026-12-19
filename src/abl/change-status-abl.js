import schema from '../api/validation/change-status-validation.js';
import { validate } from '../api/validation/validate.js';
import { randomUUID } from 'node:crypto';
import { fail } from '../shared/error.js';
import { visible } from './access.js';
export default function execute({store,session,type},{user,token,body,id}){if(!session)fail(401,'UNAUTHENTICATED');user=session.authenticate('Bearer '+(token||'')).user;if(!user||user.role!=='technician')fail(403,'FORBIDDEN');validate(schema,body);return store.transact(tx=>{const record=visible(tx,id,user,type);if(!((record.status==='open'&&body.status==='in_progress')||(record.status==='in_progress'&&body.status==='resolved')))fail(409,'INVALID_TRANSITION');record.status=body.status;return {status:200,data:record}});}
