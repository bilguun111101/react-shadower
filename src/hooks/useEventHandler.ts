import { useEffect } from "react";
import { useNonReactiveCallback } from "./useNonReactiveCallback.js";
import EventEmitter from "eventemitter3";
import type { ObjectKey } from "./useShadow.js";

export const eventEmitter = new EventEmitter()

export function useEventHandler<T>(key: ObjectKey, fn: (obj: T) => unknown) {
    const _fn = useNonReactiveCallback(fn);

    useEffect(() => {
        eventEmitter.addListener(key, _fn);
        
        return () => {
            eventEmitter.removeListener(key, _fn)
        }
    }, [_fn, key])
}