import controller from '../../controller/change-status-controller.js';
import schema from '../validation/change-status-validation.js';
export default {method:'post',path:'/issues/:id/status',policy:'technician',schema:schema,controller};
