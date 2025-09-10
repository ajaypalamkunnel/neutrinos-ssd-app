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
export class create_Book {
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
    this.serviceName = 'create_Book';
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
      instance = new create_Book(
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
    //appendnew_flow_create_Book_TimerStart
  }

  private mountAllMiddlewares() {
    log.debug('mounting all middlewares for service :: create_Book');
    //appendnew_flow_create_Book_MiddlewareStart
  }

  private mountAllPaths() {
    log.debug('mounting all paths for service :: create_Book');

    this.app['post'](
      `${this.serviceBasePath}/books`,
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
          bh = await this.bookExistQuery(bh, parentSpanInst);
          //appendnew_next_sd_8uuHhW058cWU1EUo
        } catch (e) {
          return await this.errorHandler(bh, e, 'sd_8uuHhW058cWU1EUo');
        }
      },
      this.sdService.getMiddlesWaresBySequenceId(
        null,
        'post',
        this.generatedMiddlewares
      )
    );
    //appendnew_flow_create_Book_HttpIn
  }
  //   service flows_create_Book

  //appendnew_flow_create_Book_start

  async bookExistQuery(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'bookExistQuery',
      parentSpanInst
    );
    try {
      console.log('Incoming body', bh.input.body);

      const bookDetails = bh.input.body.bookDetails;

      const bookIsbn = bookDetails.isbn;

      bh.input.findDocument = { isbn: bookIsbn };
      bh.input.insertDocument = bookDetails;
      this.tracerService.sendData(spanInst, bh);
      bh = await this.bookExist(bh, parentSpanInst);
      //appendnew_next_bookExistQuery
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_JStlnq86Yu2dgwTG',
        spanInst,
        'bookExistQuery'
      );
    }
  }

  async bookExist(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan('bookExist', parentSpanInst);
    try {
      bh.input.existingDocument = await MongoPersistance.getInstance().find(
        'sd_jJ0MDgEs3hWWESp8',
        'books',
        bh.input.findDocument,
        bh.option
      );
      this.tracerService.sendData(spanInst, bh);
      bh = await this.alreadyExist(bh, parentSpanInst);
      //appendnew_next_bookExist
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_1nYnLStwfk2GWcqB',
        spanInst,
        'bookExist'
      );
    }
  }

  async alreadyExist(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'alreadyExist',
      parentSpanInst
    );
    try {
      console.log(bh.input.existingDocument);

      if (bh.input.existingDocument) {
        bh.input.bookAlreadyExist = true;
      } else {
        bh.input.bookAlreadyExist = false;
      }

      this.tracerService.sendData(spanInst, bh);
      bh = await this.insertBook(bh, parentSpanInst);
      //appendnew_next_alreadyExist
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_Jkytw1OpGGDOWYsY',
        spanInst,
        'alreadyExist'
      );
    }
  }

  async insertBook(bh, parentSpanInst) {
    const spanInst = this.tracerService.createSpan(
      'insertBook',
      parentSpanInst
    );
    try {
      bh.local.books = await MongoPersistance.getInstance().insertOne(
        'sd_jJ0MDgEs3hWWESp8',
        'books',
        bh.option,
        bh.body.bookdetails
      );
      this.tracerService.sendData(spanInst, bh);
      await this.response(bh, parentSpanInst);
      //appendnew_next_insertBook
      return bh;
    } catch (e) {
      return await this.errorHandler(
        bh,
        e,
        'sd_Dry5RtWibHpU4WYJ',
        spanInst,
        'insertBook'
      );
    }
  }

  async response(bh, parentSpanInst) {
    try {
      bh.web.res.status(200).send(bh.books);

      return bh;
    } catch (e) {
      return await this.errorHandler(bh, e, 'sd_EJvKY4GSGDwD3SMg');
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
  //appendnew_flow_create_Book_Catch
}
