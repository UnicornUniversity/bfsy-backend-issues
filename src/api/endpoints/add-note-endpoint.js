import controller from '../../controller/add-note-controller.js';
import schema from '../validation/add-note-validation.js';
export default {method:'post',path:'/issues/:id/notes',policy:'technician',schema:schema,controller};
