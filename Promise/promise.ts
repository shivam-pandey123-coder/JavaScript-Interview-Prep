
type TPromiseReject<T> = (value : T) => void
type TPromiseResolve<T> = (reason : T) => void
type TPromiseExecutor<T , K> = (resolve : TPromiseResolve<T>, reject : TPromiseReject<K>)=> void
type TPromiseThenCallback<T> = (value : T) => void



enum PromiseState{
    PENDING = 'pending',
    FULFILLED = 'fulfiled',
    REJECTED = 'rejected'
}


class MyPromise<T,K> {
    private  _state: PromiseState = PromiseState.PENDING
    private _successCallbacksHandler : TPromiseThenCallback<T>[] = []

    constructor(executor : TPromiseExecutor<T,K>){

        executor(
            this.promiseResolver
        )
    }

    public then(handlerFn : TPromiseThenCallback<T>){
        this._successCallbacksHandler.push(handlerFn)
    }
    private promiseResolver(value : T){
        if( this._state === PromiseState.FULFILLED) return ;
        this._state = PromiseState.FULFILLED
        this._successCallbacksHandler.forEach((Cb)=>{
            Cb(value)
        }
    }
    private promiseRejecter(reason: k){
        if( this._state === PromiseState.REJECTED) return ;
        this._state = PromiseState.REJECTED
        this._successCallbacksHandler.forEach((Cb)=>{
            Cb(reason)
        }
    }
}

function customPromise(){
    return new MyPromise((resolve , reject)=>{
        resolve(1);
    })
}

customPromise()
.then(()=>{})
.catch(()=>{})
.finally(()=>{})