import {getStore} from '@netlify/blobs';
import {handlerWithStore} from '../lib/state.mjs';
export default handlerWithStore(getStore);
