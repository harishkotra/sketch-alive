// NOTICE: This is auto-generated code by BridgeJS from JavaScriptKit,
// DO NOT EDIT.
//
// To update this file, just rebuild your project or run
// `swift package bridge-js`.

export const LogLevelValues = {
    Debug: "debug",
    Info: "info",
    Warning: "warning",
    Error: "error",
    Off: "off",
};

export async function createInstantiator(options, swift) {
    let instance;
    let memory;
    let setException;
    let decodeString;
    let decodeUTF8;
    const immortalStrings = new Map();
    const textDecoder = new TextDecoder("utf-8", { ignoreBOM: true });
    const textEncoder = new TextEncoder("utf-8");
    let tmpRetString;
    let tmpRetBytes;
    let tmpRetException;
    let tmpRetOptionalBool;
    let tmpRetOptionalInt;
    let tmpRetOptionalFloat;
    let tmpRetOptionalDouble;
    let tmpRetOptionalHeapObject;
    let strStack = [];
    let i32Stack = [];
    let i64Stack = [];
    let f32Stack = [];
    let f64Stack = [];
    let ptrStack = [];
    let taStack = [];
    const enumHelpers = {};
    const structHelpers = {};

    let _exports = null;
    let bjs = null;
    const __bjs_arrayCodecCache = new WeakMap();
    function __bjs_arrayCodec(elementCodec) {
        let codec = __bjs_arrayCodecCache.get(elementCodec);
        if (codec !== undefined) {
            return codec;
        }
        codec = {
            lower(value) {
                for (let i = 0; i < value.length; i++) {
                    elementCodec.lower(value[i]);
                }
                i32Stack.push(value.length);
            },
            lift() {
                const count = i32Stack.pop();
                if (count === -1) {
                    return taStack.pop();
                }
                const result = new Array(count);
                for (let i = count - 1; i >= 0; i--) {
                    result[i] = elementCodec.lift();
                }
                return result;
            },
        };
        __bjs_arrayCodecCache.set(elementCodec, codec);
        return codec;
    }
    const __bjs_optionalCodecCache = new WeakMap();
    const __bjs_optionalCodecUndefinedOrCache = new WeakMap();
    function __bjs_optionalCodec(elementCodec, isUndefinedOr = false) {
        const cache = isUndefinedOr ? __bjs_optionalCodecUndefinedOrCache : __bjs_optionalCodecCache;
        let codec = cache.get(elementCodec);
        if (codec !== undefined) {
            return codec;
        }
        codec = {
            lower(value) {
                const isSome = isUndefinedOr ? value !== undefined : value != null;
                if (isSome) {
                    elementCodec.lower(value);
                    i32Stack.push(1);
                } else {
                    i32Stack.push(0);
                }
            },
            lift() {
                if (i32Stack.pop() === 0) {
                    return isUndefinedOr ? undefined : null;
                }
                return elementCodec.lift();
            },
        };
        cache.set(elementCodec, codec);
        return codec;
    }
    const __bjs_dictCodecCache = new WeakMap();
    function __bjs_dictCodec(valueCodec) {
        let codec = __bjs_dictCodecCache.get(valueCodec);
        if (codec !== undefined) {
            return codec;
        }
        codec = {
            lower(value) {
                const keys = Object.keys(value);
                for (let i = 0; i < keys.length; i++) {
                    __bjs_stringCodec.lower(keys[i]);
                    valueCodec.lower(value[keys[i]]);
                }
                i32Stack.push(keys.length);
            },
            lift() {
                const count = i32Stack.pop();
                const result = {};
                for (let i = 0; i < count; i++) {
                    const value = valueCodec.lift();
                    const key = __bjs_stringCodec.lift();
                    result[key] = value;
                }
                return result;
            },
        };
        __bjs_dictCodecCache.set(valueCodec, codec);
        return codec;
    }

    const __bjs_stringCodec = {
        lower: (v) => {
            const bytes = textEncoder.encode(v);
            const id = swift.memory.retain(bytes);
            i32Stack.push(bytes.length);
            i32Stack.push(id);
        },
        lift: () => {
            const string = strStack.pop();
            return string;
        },
    };
    const __bjs_primitiveCodecs = {
        Bool: {
            lower: (v) => {
                i32Stack.push(v ? 1 : 0);
            },
            lift: () => {
                const bool = i32Stack.pop() !== 0;
                return bool;
            },
        },
        Int: {
            lower: (v) => {
                i32Stack.push((v | 0));
            },
            lift: () => {
                const int = i32Stack.pop();
                return int;
            },
        },
        Int8: {
            lower: (v) => {
                i32Stack.push((v | 0));
            },
            lift: () => {
                const int = i32Stack.pop();
                return int;
            },
        },
        UInt8: {
            lower: (v) => {
                i32Stack.push((v | 0));
            },
            lift: () => {
                const int = i32Stack.pop() >>> 0;
                return int;
            },
        },
        Int16: {
            lower: (v) => {
                i32Stack.push((v | 0));
            },
            lift: () => {
                const int = i32Stack.pop();
                return int;
            },
        },
        UInt16: {
            lower: (v) => {
                i32Stack.push((v | 0));
            },
            lift: () => {
                const int = i32Stack.pop() >>> 0;
                return int;
            },
        },
        Int32: {
            lower: (v) => {
                i32Stack.push((v | 0));
            },
            lift: () => {
                const int = i32Stack.pop();
                return int;
            },
        },
        UInt32: {
            lower: (v) => {
                i32Stack.push((v | 0));
            },
            lift: () => {
                const int = i32Stack.pop() >>> 0;
                return int;
            },
        },
        UInt: {
            lower: (v) => {
                i32Stack.push((v | 0));
            },
            lift: () => {
                const int = i32Stack.pop() >>> 0;
                return int;
            },
        },
        Int64: {
            lower: (v) => {
                i64Stack.push(v);
            },
            lift: () => {
                const int = i64Stack.pop();
                return int;
            },
        },
        UInt64: {
            lower: (v) => {
                i64Stack.push(v);
            },
            lift: () => {
                const int = i64Stack.pop();
                return int;
            },
        },
        Float: {
            lower: (v) => {
                f32Stack.push(Math.fround(v));
            },
            lift: () => {
                const f32 = f32Stack.pop();
                return f32;
            },
        },
        Double: {
            lower: (v) => {
                f64Stack.push(v);
            },
            lift: () => {
                const f64 = f64Stack.pop();
                return f64;
            },
        },
        String: __bjs_stringCodec,
        JSValue: {
            lower: (v) => {
                const [vKind, vPayload1, vPayload2] = __bjs_jsValueLower(v);
                i32Stack.push(vKind);
                i32Stack.push(vPayload1);
                f64Stack.push(vPayload2);
            },
            lift: () => {
                const jsValuePayload2 = f64Stack.pop();
                const jsValuePayload1 = i32Stack.pop();
                const jsValueKind = i32Stack.pop();
                const jsValue = __bjs_jsValueTake(jsValueKind, jsValuePayload1, jsValuePayload2);
                return jsValue;
            },
        },
    };

    function __bjs_jsValueLower(value) {
        let kind;
        let payload1;
        let payload2;
        if (value === null) {
            kind = 4;
            payload1 = 0;
            payload2 = 0;
        } else {
            switch (typeof value) {
                case "boolean":
                    kind = 0;
                    payload1 = value ? 1 : 0;
                    payload2 = 0;
                    break;
                case "number":
                    kind = 2;
                    payload1 = 0;
                    payload2 = value;
                    break;
                case "string":
                    kind = 1;
                    payload1 = swift.memory.retain(value);
                    payload2 = 0;
                    break;
                case "undefined":
                    kind = 5;
                    payload1 = 0;
                    payload2 = 0;
                    break;
                case "object":
                    kind = 3;
                    payload1 = swift.memory.retain(value);
                    payload2 = 0;
                    break;
                case "function":
                    kind = 3;
                    payload1 = swift.memory.retain(value);
                    payload2 = 0;
                    break;
                case "symbol":
                    kind = 7;
                    payload1 = swift.memory.retain(value);
                    payload2 = 0;
                    break;
                case "bigint":
                    kind = 8;
                    payload1 = swift.memory.retain(value);
                    payload2 = 0;
                    break;
                default:
                    throw new TypeError("Unsupported JSValue type");
            }
        }
        return [kind, payload1, payload2];
    }
    function __bjs_jsValueLift(kind, payload1, payload2) {
        let jsValue;
        switch (kind) {
            case 0:
                jsValue = payload1 !== 0;
                break;
            case 1:
                jsValue = swift.memory.getObject(payload1);
                break;
            case 2:
                jsValue = payload2;
                break;
            case 3:
                jsValue = swift.memory.getObject(payload1);
                break;
            case 4:
                jsValue = null;
                break;
            case 5:
                jsValue = undefined;
                break;
            case 7:
                jsValue = swift.memory.getObject(payload1);
                break;
            case 8:
                jsValue = swift.memory.getObject(payload1);
                break;
            default:
                throw new TypeError("Unsupported JSValue kind " + kind);
        }
        return jsValue;
    }
    function __bjs_jsValueTake(kind, payload1, payload2) {
        const value = __bjs_jsValueLift(kind, payload1, payload2);
        if (kind === 1 || kind === 3 || kind === 7 || kind === 8) {
            swift.memory.release(payload1);
        }
        return value;
    }

    const swiftClosureRegistry = (typeof FinalizationRegistry === "undefined") ? { register: () => {}, unregister: () => {} } : new FinalizationRegistry((state) => {
        if (state.unregistered) { return; }
        instance?.exports?.bjs_release_swift_closure(state.pointer);
    });
    const makeClosure = (pointer, file, line, func) => {
        const state = { pointer, file, line, unregistered: false };
        const real = (...args) => {
            if (state.unregistered) {
                const bytes = new Uint8Array(memory.buffer, state.file >>> 0);
                let length = 0;
                while (bytes[length] !== 0) { length += 1; }
                const fileID = decodeUTF8(state.file, length);
                throw new Error(`Attempted to call a released JSTypedClosure created at ${fileID}:${state.line}`);
            }
            return func(...args);
        };
        real.__unregister = () => {
            if (state.unregistered) { return; }
            state.unregistered = true;
            swiftClosureRegistry.unregister(state);
        };
        swiftClosureRegistry.register(real, state, state);
        return swift.memory.retain(real);
    };

    const __bjs_codec_JSUint8Array = {
        lower: (v) => {
            const objId = swift.memory.retain(v);
            i32Stack.push(objId);
        },
        lift: () => {
            const objId = i32Stack.pop();
            const obj = swift.memory.getObject(objId);
            swift.memory.release(objId);
            return obj;
        },
    };
    const __bjs_codec_Dict_JSUint8Array = __bjs_dictCodec(__bjs_codec_JSUint8Array);
    const __bjs_codec_M6JSHostT10HostTensor = {
        lower: (v) => {
            structHelpers.M6JSHostT10HostTensor.lower(v);
        },
        lift: () => {
            const struct = structHelpers.M6JSHostT10HostTensor.lift();
            return struct;
        },
    };
    const __bjs_codec_Dict_M6JSHostT10HostTensor = __bjs_dictCodec(__bjs_codec_M6JSHostT10HostTensor);
    const __bjs_codec_Array_Int = __bjs_arrayCodec(__bjs_primitiveCodecs.Int);
    const __bjs_codec_Array_String = __bjs_arrayCodec(__bjs_stringCodec);

    const __bjs_createStructHelpers_M6JSHostT10HostTensor = () => ({
        lower: (value) => {
            let id;
            if (value.data != null) {
                id = swift.memory.retain(value.data);
            } else {
                id = undefined;
            }
            i32Stack.push(id !== undefined ? id : 0);
            __bjs_codec_Array_Int.lower(value.dims);
            const bytes = textEncoder.encode(value.type);
            const id1 = swift.memory.retain(bytes);
            i32Stack.push(bytes.length);
            i32Stack.push(id1);
        },
        lift: () => {
            const string = strStack.pop();
            const arrayResult = __bjs_codec_Array_Int.lift();
            const objectId = i32Stack.pop();
            let value;
            if (objectId !== 0) {
                value = swift.memory.getObject(objectId);
                swift.memory.release(objectId);
            } else {
                value = null;
            }
            return { data: value, dims: arrayResult, type: string };
        }
    });
    const __bjs_createStructHelpers_M12WasmBindingsT9ModelInfo = () => ({
        lower: (value) => {
            const bytes = textEncoder.encode(value.id);
            const id = swift.memory.retain(bytes);
            i32Stack.push(bytes.length);
            i32Stack.push(id);
            const bytes1 = textEncoder.encode(value.sdkVersion);
            const id1 = swift.memory.retain(bytes1);
            i32Stack.push(bytes1.length);
            i32Stack.push(id1);
            const bytes2 = textEncoder.encode(value.artifact);
            const id2 = swift.memory.retain(bytes2);
            i32Stack.push(bytes2.length);
            i32Stack.push(id2);
            __bjs_codec_Array_String.lower(value.sidecars);
            i32Stack.push(value.browser ? 1 : 0);
        },
        lift: () => {
            const bool = i32Stack.pop() !== 0;
            const arrayResult = __bjs_codec_Array_String.lift();
            const string = strStack.pop();
            const string1 = strStack.pop();
            const string2 = strStack.pop();
            return { id: string2, sdkVersion: string1, artifact: string, sidecars: arrayResult, browser: bool };
        }
    });

    return {
        /**
         * @param {WebAssembly.Imports} importObject
         */
        addImports: (importObject, importsContext) => {
            bjs = {};
            importObject["bjs"] = bjs;
            const imports = options.getImports(importsContext);
            bjs["swift_js_return_string"] = function(word0, word1, word2) {
                tmpRetString = decodeString(word0, word1, word2);
            }
            bjs["swift_js_init_memory"] = function(sourceId, bytesPtr) {
                const source = swift.memory.getObject(sourceId);
                swift.memory.release(sourceId);
                const bytes = new Uint8Array(memory.buffer, bytesPtr >>> 0);
                bytes.set(source);
            }
            bjs["swift_js_make_js_string"] = function(word0, word1, word2) {
                return swift.memory.retain(decodeString(word0, word1, word2));
            }
            bjs["swift_js_init_memory_with_result"] = function(ptr, len) {
                const target = new Uint8Array(memory.buffer, ptr >>> 0, len >>> 0);
                target.set(tmpRetBytes);
                tmpRetBytes = undefined;
            }
            bjs["swift_js_throw"] = function(id) {
                tmpRetException = swift.memory.retainByRef(id);
            }
            bjs["swift_js_retain"] = function(id) {
                return swift.memory.retainByRef(id);
            }
            bjs["swift_js_release"] = function(id) {
                swift.memory.release(id);
            }
            bjs["swift_js_push_i32"] = function(v) {
                i32Stack.push(v | 0);
            }
            bjs["swift_js_push_f32"] = function(v) {
                f32Stack.push(Math.fround(v));
            }
            bjs["swift_js_push_f64"] = function(v) {
                f64Stack.push(v);
            }
            bjs["swift_js_push_string"] = function(word0, word1, word2) {
                const value = decodeString(word0, word1, word2);
                strStack.push(value);
            }
            bjs["swift_js_pop_i32"] = function() {
                return i32Stack.pop();
            }
            bjs["swift_js_pop_f32"] = function() {
                return f32Stack.pop();
            }
            bjs["swift_js_pop_f64"] = function() {
                return f64Stack.pop();
            }
            bjs["swift_js_push_pointer"] = function(pointer) {
                ptrStack.push(pointer);
            }
            bjs["swift_js_pop_pointer"] = function() {
                return ptrStack.pop();
            }
            bjs["swift_js_push_i64"] = function(v) {
                i64Stack.push(v);
            }
            bjs["swift_js_pop_i64"] = function() {
                return i64Stack.pop();
            }
            const taCtors = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array];
            bjs["swift_js_push_typed_array"] = function(kind, ptr, count) {
                const Ctor = taCtors[kind];
                const byteLen = count * Ctor.BYTES_PER_ELEMENT;
                const start = ptr >>> 0;
                const copy = memory.buffer.slice(start, start + byteLen);
                taStack.push(Array.from(new Ctor(copy)));
            }
            bjs["swift_js_struct_lower_HostTensor"] = function(objectId) {
                structHelpers.M6JSHostT10HostTensor.lower(swift.memory.getObject(objectId));
            }
            bjs["swift_js_struct_lift_HostTensor"] = function() {
                const value = structHelpers.M6JSHostT10HostTensor.lift();
                return swift.memory.retain(value);
            }
            bjs["swift_js_struct_lower_ModelInfo"] = function(objectId) {
                structHelpers.M12WasmBindingsT9ModelInfo.lower(swift.memory.getObject(objectId));
            }
            bjs["swift_js_struct_lift_ModelInfo"] = function() {
                const value = structHelpers.M12WasmBindingsT9ModelInfo.lift();
                return swift.memory.retain(value);
            }
            bjs["bjs_core_register_type_handles"] = function() {};
            bjs["bjs_JSHost_register_type_handles"] = function() {};
            bjs["bjs_WasmBindings_register_type_handles"] = function() {};
            const __bjs_promiseSettlers = Symbol("JavaScriptKit.promiseSettlers");
            bjs["swift_js_make_promise"] = function() {
                let resolve, reject;
                const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
                promise[__bjs_promiseSettlers] = { resolve, reject };
                return swift.memory.retain(promise);
            }
            bjs["promise_resolve_WasmBindings_Sb"] = function(promise, value) {
                try {
                    swift.memory.getObject(promise)[__bjs_promiseSettlers].resolve(value !== 0);
                } catch (error) {
                    setException(error);
                }
            }
            bjs["promise_resolve_WasmBindings_12JSUint8ArrayC"] = function(promise, value) {
                try {
                    swift.memory.getObject(promise)[__bjs_promiseSettlers].resolve(swift.memory.getObject(value));
                } catch (error) {
                    setException(error);
                }
            }
            bjs["promise_reject_WasmBindings"] = function(promise, valueKind, valuePayload1, valuePayload2) {
                try {
                    const jsValue = __bjs_jsValueLift(valueKind, valuePayload1, valuePayload2);
                    swift.memory.getObject(promise)[__bjs_promiseSettlers].reject(jsValue);
                } catch (error) {
                    setException(error);
                }
            }
            bjs["swift_js_return_optional_bool"] = function(isSome, value) {
                if (isSome === 0) {
                    tmpRetOptionalBool = null;
                } else {
                    tmpRetOptionalBool = value !== 0;
                }
            }
            bjs["swift_js_return_optional_int"] = function(isSome, value) {
                if (isSome === 0) {
                    tmpRetOptionalInt = null;
                } else {
                    tmpRetOptionalInt = value | 0;
                }
            }
            bjs["swift_js_return_optional_float"] = function(isSome, value) {
                if (isSome === 0) {
                    tmpRetOptionalFloat = null;
                } else {
                    tmpRetOptionalFloat = Math.fround(value);
                }
            }
            bjs["swift_js_return_optional_double"] = function(isSome, value) {
                if (isSome === 0) {
                    tmpRetOptionalDouble = null;
                } else {
                    tmpRetOptionalDouble = value;
                }
            }
            bjs["swift_js_return_optional_string"] = function(isSome, word0, word1, word2) {
                if (isSome === 0) {
                    tmpRetString = null;
                } else {
                    tmpRetString = decodeString(word0, word1, word2);
                }
            }
            bjs["swift_js_return_optional_object"] = function(isSome, objectId) {
                if (isSome === 0) {
                    tmpRetString = null;
                } else {
                    tmpRetString = swift.memory.getObject(objectId);
                }
            }
            bjs["swift_js_return_optional_heap_object"] = function(isSome, pointer) {
                if (isSome === 0) {
                    tmpRetOptionalHeapObject = null;
                } else {
                    tmpRetOptionalHeapObject = pointer;
                }
            }
            bjs["swift_js_get_optional_int_presence"] = function() {
                return tmpRetOptionalInt != null ? 1 : 0;
            }
            bjs["swift_js_get_optional_int_value"] = function() {
                const value = tmpRetOptionalInt;
                tmpRetOptionalInt = undefined;
                return value;
            }
            bjs["swift_js_get_optional_string"] = function() {
                const str = tmpRetString;
                tmpRetString = undefined;
                if (str == null) {
                    return -1;
                } else {
                    const bytes = textEncoder.encode(str);
                    tmpRetBytes = bytes;
                    return bytes.length;
                }
            }
            bjs["swift_js_get_optional_float_presence"] = function() {
                return tmpRetOptionalFloat != null ? 1 : 0;
            }
            bjs["swift_js_get_optional_float_value"] = function() {
                const value = tmpRetOptionalFloat;
                tmpRetOptionalFloat = undefined;
                return value;
            }
            bjs["swift_js_get_optional_double_presence"] = function() {
                return tmpRetOptionalDouble != null ? 1 : 0;
            }
            bjs["swift_js_get_optional_double_value"] = function() {
                const value = tmpRetOptionalDouble;
                tmpRetOptionalDouble = undefined;
                return value;
            }
            bjs["swift_js_get_optional_heap_object_pointer"] = function() {
                const pointer = tmpRetOptionalHeapObject;
                tmpRetOptionalHeapObject = undefined;
                return pointer || 0;
            }
            bjs["swift_js_closure_unregister"] = function(funcRef) {}
            bjs["swift_js_closure_unregister"] = function(funcRef) {
                const func = swift.memory.getObject(funcRef);
                func.__unregister();
            }
            bjs["invoke_js_callback_JSHost_6JSHosts7JSValueV_y"] = function(callbackId, param0Kind, param0Payload1, param0Payload2) {
                try {
                    const callback = swift.memory.getObject(callbackId);
                    const jsValue = __bjs_jsValueLift(param0Kind, param0Payload1, param0Payload2);
                    callback(jsValue);
                } catch (error) {
                    setException(error);
                }
            }
            bjs["make_swift_closure_JSHost_6JSHosts7JSValueV_y"] = function(boxPtr, file, line) {
                const lower_closure_JSHost_6JSHosts7JSValueV_y = function(param0) {
                    const [param0Kind, param0Payload1, param0Payload2] = __bjs_jsValueLower(param0);
                    instance.exports.invoke_swift_closure_JSHost_6JSHosts7JSValueV_y(boxPtr, param0Kind, param0Payload1, param0Payload2);
                    if (tmpRetException) {
                        const error = swift.memory.getObject(tmpRetException);
                        swift.memory.release(tmpRetException);
                        tmpRetException = undefined;
                        throw error;
                    }
                };
                return makeClosure(boxPtr, file, line, lower_closure_JSHost_6JSHosts7JSValueV_y);
            }
            bjs["invoke_js_callback_JSHost_6JSHostsSD10HostTensorV_y"] = function(callbackId) {
                try {
                    const callback = swift.memory.getObject(callbackId);
                    const dictResult = __bjs_codec_Dict_M6JSHostT10HostTensor.lift();
                    callback(dictResult);
                } catch (error) {
                    setException(error);
                }
            }
            bjs["make_swift_closure_JSHost_6JSHostsSD10HostTensorV_y"] = function(boxPtr, file, line) {
                const lower_closure_JSHost_6JSHostsSD10HostTensorV_y = function(param0) {
                    __bjs_codec_Dict_M6JSHostT10HostTensor.lower(param0);
                    instance.exports.invoke_swift_closure_JSHost_6JSHostsSD10HostTensorV_y(boxPtr);
                    if (tmpRetException) {
                        const error = swift.memory.getObject(tmpRetException);
                        swift.memory.release(tmpRetException);
                        tmpRetException = undefined;
                        throw error;
                    }
                };
                return makeClosure(boxPtr, file, line, lower_closure_JSHost_6JSHostsSD10HostTensorV_y);
            }
            bjs["invoke_js_callback_JSHost_6JSHosty_y"] = function(callbackId) {
                try {
                    const callback = swift.memory.getObject(callbackId);
                    callback();
                } catch (error) {
                    setException(error);
                }
            }
            bjs["make_swift_closure_JSHost_6JSHosty_y"] = function(boxPtr, file, line) {
                const lower_closure_JSHost_6JSHosty_y = function() {
                    instance.exports.invoke_swift_closure_JSHost_6JSHosty_y(boxPtr);
                    if (tmpRetException) {
                        const error = swift.memory.getObject(tmpRetException);
                        swift.memory.release(tmpRetException);
                        tmpRetException = undefined;
                        throw error;
                    }
                };
                return makeClosure(boxPtr, file, line, lower_closure_JSHost_6JSHosty_y);
            }
            bjs["swift_js_closure_unregister"] = function(funcRef) {
                const func = swift.memory.getObject(funcRef);
                func.__unregister();
            }
            bjs["invoke_js_callback_WasmBindings_12WasmBindingsSd_y"] = function(callbackId, param0) {
                try {
                    const callback = swift.memory.getObject(callbackId);
                    callback(param0);
                } catch (error) {
                    setException(error);
                }
            }
            bjs["make_swift_closure_WasmBindings_12WasmBindingsSd_y"] = function(boxPtr, file, line) {
                const lower_closure_WasmBindings_12WasmBindingsSd_y = function(param0) {
                    instance.exports.invoke_swift_closure_WasmBindings_12WasmBindingsSd_y(boxPtr, param0);
                    if (tmpRetException) {
                        const error = swift.memory.getObject(tmpRetException);
                        swift.memory.release(tmpRetException);
                        tmpRetException = undefined;
                        throw error;
                    }
                };
                return makeClosure(boxPtr, file, line, lower_closure_WasmBindings_12WasmBindingsSd_y);
            }
            const JSHost = importObject["JSHost"] = importObject["JSHost"] || {};
            JSHost["bjs_dalModelHost_get"] = function bjs_dalModelHost_get() {
                try {
                    let ret = imports.dalModelHost;
                    return swift.memory.retain(ret);
                } catch (error) {
                    setException(error);
                    return 0
                }
            }
            JSHost["bjs_DalModelHost_createSessionFromPath"] = function bjs_DalModelHost_createSessionFromPath(resolveRef, rejectRef, self, pathWord0, pathWord1, pathWord2, nameWord0, nameWord1, nameWord2) {
                const resolve = swift.memory.getObject(resolveRef);
                const reject = swift.memory.getObject(rejectRef);
                try {
                    const string = decodeString(pathWord0, pathWord1, pathWord2);
                    const string1 = decodeString(nameWord0, nameWord1, nameWord2);
                    Promise.resolve(swift.memory.getObject(self).createSessionFromPath(string, string1)).then(resolve).catch(reject);
                } catch (error) {
                    reject(error);
                }
            }
            JSHost["bjs_DalModelHost_createSessionFromBytes"] = function bjs_DalModelHost_createSessionFromBytes(resolveRef, rejectRef, self, bytes, nameWord0, nameWord1, nameWord2) {
                const resolve = swift.memory.getObject(resolveRef);
                const reject = swift.memory.getObject(rejectRef);
                try {
                    const string = decodeString(nameWord0, nameWord1, nameWord2);
                    Promise.resolve(swift.memory.getObject(self).createSessionFromBytes(swift.memory.getObject(bytes), string)).then(resolve).catch(reject);
                } catch (error) {
                    reject(error);
                }
            }
            JSHost["bjs_DalModelHost_inputWidth"] = function bjs_DalModelHost_inputWidth(self, inputWord0, inputWord1, inputWord2, nameWord0, nameWord1, nameWord2) {
                try {
                    const string = decodeString(inputWord0, inputWord1, inputWord2);
                    const string1 = decodeString(nameWord0, nameWord1, nameWord2);
                    let ret = swift.memory.getObject(self).inputWidth(string, string1);
                    return ret;
                } catch (error) {
                    setException(error);
                    return 0
                }
            }
            JSHost["bjs_DalModelHost_run"] = function bjs_DalModelHost_run(resolveRef, rejectRef, self, nameWord0, nameWord1, nameWord2) {
                const resolve = swift.memory.getObject(resolveRef);
                const reject = swift.memory.getObject(rejectRef);
                try {
                    const dictResult = __bjs_codec_Dict_M6JSHostT10HostTensor.lift();
                    const string = decodeString(nameWord0, nameWord1, nameWord2);
                    Promise.resolve(swift.memory.getObject(self).run(dictResult, string)).then(resolve).catch(reject);
                } catch (error) {
                    reject(error);
                }
            }
            JSHost["bjs_DalModelHost_runSignature"] = function bjs_DalModelHost_runSignature(resolveRef, rejectRef, self, signatureWord0, signatureWord1, signatureWord2, nameWord0, nameWord1, nameWord2) {
                const resolve = swift.memory.getObject(resolveRef);
                const reject = swift.memory.getObject(rejectRef);
                try {
                    const string = decodeString(signatureWord0, signatureWord1, signatureWord2);
                    const dictResult = __bjs_codec_Dict_M6JSHostT10HostTensor.lift();
                    const string1 = decodeString(nameWord0, nameWord1, nameWord2);
                    Promise.resolve(swift.memory.getObject(self).runSignature(string, dictResult, string1)).then(resolve).catch(reject);
                } catch (error) {
                    reject(error);
                }
            }
        },
        setInstance: (i) => {
            if (memory !== i.exports.memory) immortalStrings.clear();
            instance = i;
            memory = instance.exports.memory;

            decodeUTF8 = (ptr, len) => { const bytes = new Uint8Array(memory.buffer, ptr >>> 0, len >>> 0); return textDecoder.decode(bytes.buffer instanceof ArrayBuffer ? bytes : bytes.slice()); }
            decodeString = (() => {
                const byteAt = (word0, word1, byteIndex) =>
                    byteIndex < 4
                        ? (word0 >>> (byteIndex * 8)) & 255
                        : (word1 >>> ((byteIndex - 4) * 8)) & 255;
                // Valid small Swift strings need at most eight UTF-16 code units.
                const decodeSmallUTF8 = (word0, word1, count) => {
                    if (count > 8) {
                        throw new Error(`Unsupported Swift inline String length: ${count} UTF-8 bytes (maximum 8). The Swift String layout may have changed; update JavaScriptKit and regenerate BridgeJS glue.`);
                    }
                    let byteIndex = 0,
                        unitCount = 0,
                        u0 = 0,
                        u1 = 0,
                        u2 = 0,
                        u3 = 0,
                        u4 = 0,
                        u5 = 0,
                        u6 = 0,
                        u7 = 0;
                    while (byteIndex < count) {
                        const b0 = byteAt(word0, word1, byteIndex++);
                        let codePoint;
                        if (b0 < 128) codePoint = b0;
                        else if (b0 < 224) codePoint = ((b0 & 31) << 6) | (byteAt(word0, word1, byteIndex++) & 63);
                        else if (b0 < 240) {
                            const b1 = byteAt(word0, word1, byteIndex++),
                                b2 = byteAt(word0, word1, byteIndex++);
                            codePoint = ((b0 & 15) << 12) | ((b1 & 63) << 6) | (b2 & 63);
                        } else {
                            const b1 = byteAt(word0, word1, byteIndex++),
                                b2 = byteAt(word0, word1, byteIndex++),
                                b3 = byteAt(word0, word1, byteIndex++);
                            codePoint = ((b0 & 7) << 18) | ((b1 & 63) << 12) | ((b2 & 63) << 6) | (b3 & 63);
                        }
                        const supplementary = codePoint > 0xffff;
                        const codeUnit = supplementary
                            ? 0xd800 + ((codePoint - 0x10000) >>> 10)
                            : codePoint;
                        switch (unitCount++) {
                            case 0:
                                u0 = codeUnit;
                                break;
                            case 1:
                                u1 = codeUnit;
                                break;
                            case 2:
                                u2 = codeUnit;
                                break;
                            case 3:
                                u3 = codeUnit;
                                break;
                            case 4:
                                u4 = codeUnit;
                                break;
                            case 5:
                                u5 = codeUnit;
                                break;
                            case 6:
                                u6 = codeUnit;
                                break;
                            case 7:
                                u7 = codeUnit;
                                break;
                        }
                        if (supplementary) {
                            const lowSurrogate = 0xdc00 + ((codePoint - 0x10000) & 1023);
                            switch (unitCount++) {
                                case 0:
                                    u0 = lowSurrogate;
                                    break;
                                case 1:
                                    u1 = lowSurrogate;
                                    break;
                                case 2:
                                    u2 = lowSurrogate;
                                    break;
                                case 3:
                                    u3 = lowSurrogate;
                                    break;
                                case 4:
                                    u4 = lowSurrogate;
                                    break;
                                case 5:
                                    u5 = lowSurrogate;
                                    break;
                                case 6:
                                    u6 = lowSurrogate;
                                    break;
                                case 7:
                                    u7 = lowSurrogate;
                                    break;
                            }
                        }
                    }
                    switch (unitCount) {
                        case 0:
                            return "";
                        case 1:
                            return String.fromCharCode(u0);
                        case 2:
                            return String.fromCharCode(u0, u1);
                        case 3:
                            return String.fromCharCode(u0, u1, u2);
                        case 4:
                            return String.fromCharCode(u0, u1, u2, u3);
                        case 5:
                            return String.fromCharCode(u0, u1, u2, u3, u4);
                        case 6:
                            return String.fromCharCode(u0, u1, u2, u3, u4, u5);
                        case 7:
                            return String.fromCharCode(u0, u1, u2, u3, u4, u5, u6);
                        case 8:
                            return String.fromCharCode(u0, u1, u2, u3, u4, u5, u6, u7);
                    }
                };
                const decodeSmall = (word0, word1, word2) => {
                    const count = (word2 >>> 8) & 0x0f;
                    if ((word2 & 0x4000 /* ASCII */) === 0) return decodeSmallUTF8(word0, word1, count);
                    const char = String.fromCharCode;
                    switch (count) {
                        case 0: return "";
                        case 1: return char(word0 & 0xff);
                        case 2: return char(word0 & 0xff, (word0 >>> 8) & 0xff);
                        case 3: return char(word0 & 0xff, (word0 >>> 8) & 0xff, (word0 >>> 16) & 0xff);
                        case 4: return char(word0 & 0xff, (word0 >>> 8) & 0xff, (word0 >>> 16) & 0xff, word0 >>> 24);
                        case 5: return char(word0 & 0xff, (word0 >>> 8) & 0xff, (word0 >>> 16) & 0xff, word0 >>> 24, word1 & 0xff);
                        case 6: return char(word0 & 0xff, (word0 >>> 8) & 0xff, (word0 >>> 16) & 0xff, word0 >>> 24, word1 & 0xff, (word1 >>> 8) & 0xff);
                        case 7: return char(word0 & 0xff, (word0 >>> 8) & 0xff, (word0 >>> 16) & 0xff, word0 >>> 24, word1 & 0xff, (word1 >>> 8) & 0xff, (word1 >>> 16) & 0xff);
                        case 8: return char(word0 & 0xff, (word0 >>> 8) & 0xff, (word0 >>> 16) & 0xff, word0 >>> 24, word1 & 0xff, (word1 >>> 8) & 0xff, (word1 >>> 16) & 0xff, word1 >>> 24);
                        default:
                            throw new Error(`Unsupported Swift inline String length: ${count} UTF-8 bytes (maximum 8). The Swift String layout may have changed; update JavaScriptKit and regenerate BridgeJS glue.`);
                    }
                };
                return (word0, word1, word2) => {
                    if (word2 & 0x2000 /* small */) return decodeSmall(word0, word1, word2);
                    const ptr = (word1 + 20 /* nativeBias */) >>> 0;
                    const len = word0 >>> 0;
                    if ((word2 & 0x8000 /* immortal */) === 0 || len >= 0x200000 /* 2^21 Number key */) return decodeUTF8(ptr, len);
                    const key = ptr + len * 0x100000000;
                    const cached = immortalStrings.get(key);
                    if (cached !== undefined) return cached;
                    const value = decodeUTF8(ptr, len);
                    immortalStrings.set(key, value);
                    return value;
                };
            })();

            setException = (error) => {
                instance.exports._swift_js_exception.value = swift.memory.retain(error)
            }
        },
        /** @param {WebAssembly.Instance} instance */
        createExports: (instance) => {
            const js = swift.memory.heap;
            const __bjs_helpers_M6JSHostT10HostTensor = __bjs_createStructHelpers_M6JSHostT10HostTensor();
            structHelpers.M6JSHostT10HostTensor = __bjs_helpers_M6JSHostT10HostTensor;

            const __bjs_helpers_M12WasmBindingsT9ModelInfo = __bjs_createStructHelpers_M12WasmBindingsT9ModelInfo();
            structHelpers.M12WasmBindingsT9ModelInfo = __bjs_helpers_M12WasmBindingsT9ModelInfo;

            const exports = {
                modelInfo: function bjs_modelInfo() {
                    instance.exports.bjs_modelInfo();
                    if (tmpRetException) {
                        const error = swift.memory.getObject(tmpRetException);
                        swift.memory.release(tmpRetException);
                        tmpRetException = undefined;
                        throw error;
                    }
                    const structValue = structHelpers.M12WasmBindingsT9ModelInfo.lift();
                    return structValue;
                },
                create: function bjs_create(cacheRoot, directory) {
                    const isSome = cacheRoot != null;
                    let result, result1;
                    if (isSome) {
                        const cacheRootBytes = textEncoder.encode(cacheRoot);
                        const cacheRootId = swift.memory.retain(cacheRootBytes);
                        result = cacheRootId;
                        result1 = cacheRootBytes.length;
                    } else {
                        result = 0;
                        result1 = 0;
                    }
                    const isSome1 = directory != null;
                    let result2, result3;
                    if (isSome1) {
                        const directoryBytes = textEncoder.encode(directory);
                        const directoryId = swift.memory.retain(directoryBytes);
                        result2 = directoryId;
                        result3 = directoryBytes.length;
                    } else {
                        result2 = 0;
                        result3 = 0;
                    }
                    const ret = instance.exports.bjs_create(+isSome, result, result1, +isSome1, result2, result3);
                    return ret;
                },
                createVariant: function bjs_createVariant(variant, cacheRoot, directory) {
                    const variantBytes = textEncoder.encode(variant);
                    const variantId = swift.memory.retain(variantBytes);
                    const isSome = cacheRoot != null;
                    let result, result1;
                    if (isSome) {
                        const cacheRootBytes = textEncoder.encode(cacheRoot);
                        const cacheRootId = swift.memory.retain(cacheRootBytes);
                        result = cacheRootId;
                        result1 = cacheRootBytes.length;
                    } else {
                        result = 0;
                        result1 = 0;
                    }
                    const isSome1 = directory != null;
                    let result2, result3;
                    if (isSome1) {
                        const directoryBytes = textEncoder.encode(directory);
                        const directoryId = swift.memory.retain(directoryBytes);
                        result2 = directoryId;
                        result3 = directoryBytes.length;
                    } else {
                        result2 = 0;
                        result3 = 0;
                    }
                    const ret = instance.exports.bjs_createVariant(variantId, variantBytes.length, +isSome, result, result1, +isSome1, result2, result3);
                    return ret;
                },
                createSelfHostedVariant: function bjs_createSelfHostedVariant(variant, files) {
                    const variantBytes = textEncoder.encode(variant);
                    const variantId = swift.memory.retain(variantBytes);
                    __bjs_codec_Dict_JSUint8Array.lower(files);
                    const ret = instance.exports.bjs_createSelfHostedVariant(variantId, variantBytes.length);
                    if (tmpRetException) {
                        const error = swift.memory.getObject(tmpRetException);
                        swift.memory.release(tmpRetException);
                        tmpRetException = undefined;
                        throw error;
                    }
                    return ret;
                },
                createSelfHosted: function bjs_createSelfHosted(files) {
                    __bjs_codec_Dict_JSUint8Array.lower(files);
                    const ret = instance.exports.bjs_createSelfHosted();
                    if (tmpRetException) {
                        const error = swift.memory.getObject(tmpRetException);
                        swift.memory.release(tmpRetException);
                        tmpRetException = undefined;
                        throw error;
                    }
                    return ret;
                },
                isDownloaded: function bjs_isDownloaded(handle) {
                    const ret = instance.exports.bjs_isDownloaded(handle);
                    return ret !== 0;
                },
                download: function bjs_download(handle, onProgress) {
                    const callbackId = swift.memory.retain(onProgress);
                    const ret = instance.exports.bjs_download(handle, callbackId);
                    if (tmpRetException) {
                        const error = swift.memory.getObject(tmpRetException);
                        swift.memory.release(tmpRetException);
                        tmpRetException = undefined;
                        throw error;
                    }
                    const ret1 = swift.memory.getObject(ret);
                    swift.memory.release(ret);
                    return ret1;
                },
                run: function bjs_run(handle, input, options, group, deviceId) {
                    const isSome = options != null;
                    let result;
                    if (isSome) {
                        result = swift.memory.retain(options);
                    } else {
                        result = 0;
                    }
                    const isSome1 = group != null;
                    let result1, result2;
                    if (isSome1) {
                        const groupBytes = textEncoder.encode(group);
                        const groupId = swift.memory.retain(groupBytes);
                        result1 = groupId;
                        result2 = groupBytes.length;
                    } else {
                        result1 = 0;
                        result2 = 0;
                    }
                    const isSome2 = deviceId != null;
                    let result3, result4;
                    if (isSome2) {
                        const deviceIdBytes = textEncoder.encode(deviceId);
                        const deviceIdId = swift.memory.retain(deviceIdBytes);
                        result3 = deviceIdId;
                        result4 = deviceIdBytes.length;
                    } else {
                        result3 = 0;
                        result4 = 0;
                    }
                    const ret = instance.exports.bjs_run(handle, swift.memory.retain(input), +isSome, result, +isSome1, result1, result2, +isSome2, result3, result4);
                    if (tmpRetException) {
                        const error = swift.memory.getObject(tmpRetException);
                        swift.memory.release(tmpRetException);
                        tmpRetException = undefined;
                        throw error;
                    }
                    const ret1 = swift.memory.getObject(ret);
                    swift.memory.release(ret);
                    return ret1;
                },
                configure: function bjs_configure(apiKey) {
                    const apiKeyBytes = textEncoder.encode(apiKey);
                    const apiKeyId = swift.memory.retain(apiKeyBytes);
                    instance.exports.bjs_configure(apiKeyId, apiKeyBytes.length);
                },
                configureDeviceIdSecret: function bjs_configureDeviceIdSecret(secret) {
                    const isSome = secret != null;
                    let result, result1;
                    if (isSome) {
                        const secretBytes = textEncoder.encode(secret);
                        const secretId = swift.memory.retain(secretBytes);
                        result = secretId;
                        result1 = secretBytes.length;
                    } else {
                        result = 0;
                        result1 = 0;
                    }
                    instance.exports.bjs_configureDeviceIdSecret(+isSome, result, result1);
                },
                endCallGroup: function bjs_endCallGroup(id) {
                    const isSome = id != null;
                    let result, result1;
                    if (isSome) {
                        const idBytes = textEncoder.encode(id);
                        const idId = swift.memory.retain(idBytes);
                        result = idId;
                        result1 = idBytes.length;
                    } else {
                        result = 0;
                        result1 = 0;
                    }
                    instance.exports.bjs_endCallGroup(+isSome, result, result1);
                },
                destroy: function bjs_destroy(handle) {
                    instance.exports.bjs_destroy(handle);
                },
                flushLicenses: function bjs_flushLicenses() {
                    const ret = instance.exports.bjs_flushLicenses();
                    const ret1 = swift.memory.getObject(ret);
                    swift.memory.release(ret);
                    return ret1;
                },
                setLogLevel: function bjs_setLogLevel(level) {
                    const levelBytes = textEncoder.encode(level);
                    const levelId = swift.memory.retain(levelBytes);
                    instance.exports.bjs_setLogLevel(levelId, levelBytes.length);
                },
                LogLevel: LogLevelValues,
                antAlloc: function bjs_antAlloc(bytes) {
                    const ret = instance.exports.bjs_antAlloc(bytes);
                    return ret;
                },
                antRegister: function bjs_antRegister(name, pointer, bytes) {
                    const nameBytes = textEncoder.encode(name);
                    const nameId = swift.memory.retain(nameBytes);
                    instance.exports.bjs_antRegister(nameId, nameBytes.length, pointer, bytes);
                },
            };
            _exports = exports;
            return exports;
        },
    }
}