// _neu_generated_code__dont_modify_directly_
let instance = null;
//CORE_REFERENCE_IMPORTS
//append_imports_start

import cookieParser from 'cookie-parser'; //_splitter_
import { dirname } from 'path'; //_splitter_
import { fileURLToPath } from 'url'; //_splitter_
import { SDBaseService } from '../services/SDBaseService'; //_splitter_
import { TracerService } from '../services/TracerService'; //_splitter_
import log from '../utils/Logger'; //_splitter_
import { MongoPersistance } from '../utils/ndefault-mongodb/Mongodb/MongoPersistance'; //_splitter_
//append_imports_end
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
export class Audit {
  private sdService = new SDBaseService();
  private tracerService = new TracerService();
  private app;
  private serviceBasePath: string;
  private generatedMiddlewares: Object;
  private serviceName: string;

  private globalTimers: any;
  private constructor(
    app,
    generatedeMiddlewares,
    routeCall,
    middlewareCall,
    globalTimers
  ) {
    this.serviceName = 'Audit';
    this.app = app;
    this.serviceBasePath = this.app.settings.base;
    this.generatedMiddlewares = generatedeMiddlewares;
    this.globalTimers = globalTimers;
  }

  static getInstance(
    app?,
    generatedeMiddlewares?,
    routeCall?,
    middlewareCall?,
    globalTimers?
  ) {
    if (!instance) {
      instance = new Audit(
        app,
        generatedeMiddlewares,
        routeCall,
        middlewareCall,
        globalTimers
      );
    }
    instance.mountCalls(routeCall, middlewareCall);
    return instance;
  }

  private mountCalls(routeCall, middlewareCall) {
    if (routeCall) {
      this.mountAllPaths();
      this.mountAllListeners();
    }
    if (middlewareCall) {
      this.generatedMiddlewares[this.serviceName] = {};
      this.mountAllMiddlewares();
      this.mountTimers();
    }
  }

  async mountAllListeners() {
    //append_listeners
  }

  async mountTimers() {
    //appendnew_flow_Audit_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: Audit');
    //appendnew_flow_Audit_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: Audit');

    this.app['get'](
      `${this.serviceBasePath}/audit-log`,
      cookieParser(),
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'pre',
        this.generatedMiddlewares
      ),

      async (req, res, next) => {
        let bh: any = {};
        try {
          bh = this.sdService.__constructDefault(
            { local: {}, input: {} },
            req,
            res,
            next
          );
          let parentSpanInst = null;
          bh = await this.scriptForAudit(bh, parentSpanInst);
          //appendnew_next_sd_q3AzlRKjHgyI4vre
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_q3AzlRKjHgyI4vre');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_Audit_HttpIn
  }
  //   service flows_Audit

  //appendnew_flow_Audit_start

  async scriptForAudit(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'scriptForAudit',
      parentSpanInst
    );
    try {
      const auditLog = {
        method: bh.input.operation,
        timestamp: new Date(),
        resourseId: (bh.input = resourceId),
      };

      bh.input.auditLog = auditLog;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.auditLogsDatabase(bh, parentSpanInst);
      //appendnew_next_scriptForAudit
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_kXopkawcHOv2rStT',
        spanInst,
        'scriptForAudit'
      );
    }
  }

  async auditLogsDatabase(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'auditLogsDatabase',
      parentSpanInst
    );
    try {
      bh.res = await MongoPersistance.getInstance().insertOne(
        'sd_jJ0MDgEs3hWWESp8',
        'audits',
        bh.option,
        bh.input.auditLog
      );
      this.tracerService.sendData(spanInst, bh);
      bh = await this.sd_bAbav56hndUUUcE5(bh, parentSpanInst);
      //appendnew_next_auditLogsDatabase
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_e50hjEywMWEs1OSS',
        spanInst,
        'auditLogsDatabase'
      );
    }
  }

  async sd_bAbav56hndUUUcE5(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'sd_bAbav56hndUUUcE5',
      parentSpanInst
    );
    try {
      this.tracerService.sendData(spanInst, bh);
      //appendnew_next_sd_bAbav56hndUUUcE5
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_bAbav56hndUUUcE5',
        spanInst,
        'sd_bAbav56hndUUUcE5'
      );
    }
  }

  //appendnew_node

  // error_handler_slot
  private async errorHandler(
    bh,
    e,
    src,
    parentSpanInst?,
    functionName?
  ): Promise<any> {
    console.error(e);
    bh.error = e;
    bh.errorSource = src;
    bh.errorFunName = functionName;
    this.tracerService.sendData(parentSpanInst, bh, true);
    if (bh.web.next) {
      bh.web.next(e);
    } else {
      throw e;
    }
  }
  //appendnew_flow_Audit_Catch
}
