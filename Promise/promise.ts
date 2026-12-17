
type TPromiseReject<K> = (reason: K) => void;
type TPromiseResolve<T> = (value: T) => void;

type TPromiseExecutor<T, K> = (
  resolve: TPromiseResolve<T>,
  reject: TPromiseReject<K>
) => void;

type TPromiseThenCallback<T> = (value: T) => void;
type TPromiseCatchCallback<K> = (reason: K) => void;
type TPromiseFinallyCallback = () => void;

enum PromiseState {
  PENDING = "pending",
  FULFILLED = "fulfilled",
  REJECTED = "rejected"
}

class MyPromise<T, K> {
  private _state: PromiseState = PromiseState.PENDING;

  private _value?: T;
  private _reason?: K;

  private _successCallbacksHandler: TPromiseThenCallback<T>[] = [];
  private _failureCallbacksHandler: TPromiseCatchCallback<K>[] = [];
  private _finallyCallbacksHandler: TPromiseFinallyCallback[] = [];

  constructor(executor: TPromiseExecutor<T, K>) {
    try {
      executor(
        this.promiseResolver.bind(this),
        this.promiseRejecter.bind(this)
      );
    } catch (error) {
      this.promiseRejecter(error as K);
    }
  }

  public then(handlerFn: TPromiseThenCallback<T>): this {
    if (this._state === PromiseState.FULFILLED) {
      handlerFn(this._value as T);
    } else if (this._state === PromiseState.PENDING) {
      this._successCallbacksHandler.push(handlerFn);
    }

    return this;
  }

  public catch(handlerFn: TPromiseCatchCallback<K>): this {
    if (this._state === PromiseState.REJECTED) {
      handlerFn(this._reason as K);
    } else if (this._state === PromiseState.PENDING) {
      this._failureCallbacksHandler.push(handlerFn);
    }

    return this;
  }

  public finally(handlerFn: TPromiseFinallyCallback): this {
    if (this._state !== PromiseState.PENDING) {
      handlerFn();
    } else {
      this._finallyCallbacksHandler.push(handlerFn);
    }

    return this;
  }

  private promiseResolver(value: T): void {
    if (this._state !== PromiseState.PENDING) return;

    this._state = PromiseState.FULFILLED;
    this._value = value;

    this._successCallbacksHandler.forEach((callback) => {
      callback(value);
    });

    this.runFinallyCallbacks();
  }

  private promiseRejecter(reason: K): void {
    if (this._state !== PromiseState.PENDING) return;

    this._state = PromiseState.REJECTED;
    this._reason = reason;

    this._failureCallbacksHandler.forEach((callback) => {
      callback(reason);
    });

    this.runFinallyCallbacks();
  }

  private runFinallyCallbacks(): void {
    this._finallyCallbacksHandler.forEach((callback) => {
      callback();
    });

    this._finallyCallbacksHandler = [];
  }
}

function customPromise(): MyPromise<number, number> {
  return new MyPromise<number, number>((resolve, reject) => {
    resolve(1);
    reject(2);
  });
}

const p1 = customPromise()
  .then((value) => {
    console.log("Our promise is resolved with value:", value);
  })
  .catch((reason) => {
    console.log("Our promise is rejected with reason:", reason);
  })
  .finally(() => {
    console.log("Promise execution completed");
  });
