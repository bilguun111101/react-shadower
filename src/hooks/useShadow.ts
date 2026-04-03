import { useMemo, useState } from "react"
import { useEventHandler } from "./useEventHandler.js";
import { useNonReactiveCallback } from "./useNonReactiveCallback.js";

export type WeakKey = object
export type ObjectKey = string | symbol;

const shadows: WeakMap<WeakKey, any> = new WeakMap();

export function useShadow<T extends object>(objectId: ObjectKey, object: T) {
    const [shadow, setShadow] = useState(() => shadows.get(object))
    const [prevObj, setPrevObj] = useState(object);

    const reload = useNonReactiveCallback(() => {
        const shadow = shadows.get(object);
        shadow && setShadow(shadow);
    })

    if (shadow !== prevObj) {
        setPrevObj(object);
        setShadow(reload);
    }

    const data = useMemo(() => {
        if (shadow) return shadow
        shadows.set(object, object);
        return object
    }, [object])

    useEventHandler(objectId, reload)

    return useMemo(() => ({
        data,
    }), [data])
}