import {createApp} from '../backend/server.js';
// One warm instance shares bounded caches; no listening socket or writable disk required.
const {app}=createApp({serveSite:false,serverless:true});
export default app;
