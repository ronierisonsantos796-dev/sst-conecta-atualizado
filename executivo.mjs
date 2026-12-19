import {getStore} from '@netlify/blobs';
import {executiveHandler} from '../lib/executive.mjs';
export default executiveHandler(getStore);
