import { useCallback, useInsertionEffect, useRef } from "react";

export function useNonReactiveCallback<T extends Function>(cb: T) {
    const cbRef = useRef(cb)
    
    useInsertionEffect(() => {
        cbRef.current = cb
    }, [cb])

    return useCallback((...args: any) => 
        cbRef.current(...args), [cbRef]
    )
}