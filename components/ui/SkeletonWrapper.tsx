import React from 'react'
import { Skeleton } from "./skeleton";
import { cn } from "@/lib/utils";

function SkeletonWrapper({
    children,
    isloading,
    fullwidth = true,
}: {
    children: React.ReactNode,
    isloading: boolean,
    fullwidth?: boolean

}) {

    if (!isloading) return children;
    return (<Skeleton className={
        cn(fullwidth && "w-full")}>
        <div className="opacity-0">{children}</div>
    </Skeleton>
    );
}


export default SkeletonWrapper