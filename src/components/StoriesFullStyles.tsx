"use client";

import dynamic from "next/dynamic";

// The shared app stylesheet is loaded only for the Stories layout.
export default dynamic(() => import("./SharedGlobalStyles"));
