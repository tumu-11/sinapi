import type { ServiceMeta } from "@/content/site";
import { cn } from "@/lib/utils";

import { PhotoPrint, TactileObject } from "./TactileObjects";
import { Tilt } from "./Tilt";

/**
 * One service as a picture: an illustrative still life in the route's colour, the service's
 * paper object leaning over it, and one of SINAPI's own photos pinned to a corner.
 * Expects --route to be set by a parent.
 */
export function ServiceVisual({ service, name, labels, flip = false, eager = false, className }: { service: ServiceMeta; name: string; labels: string[]; flip?: boolean; eager?: boolean; className?: string }) {
  return (
    <div className={cn("relative min-w-0", className)}>
      <figure className="art-frame group">
        <img
          src={service.art}
          alt=""
          width={1200}
          height={900}
          loading={eager ? "eager" : "lazy"}
          {...(eager ? { fetchPriority: "high" as const } : {})}
          decoding="async"
          className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 origin-left bg-route transition-transform duration-500 ease-out group-hover:scale-y-[2.5]" />
      </figure>
      <div className={cn("relative z-10 -mt-16 flex px-3 sm:-mt-24 sm:px-8", flip ? "justify-start" : "justify-end")}>
        <Tilt className="w-full max-w-sm">
          <TactileObject service={service.key} labels={labels} className={cn("flex w-full justify-center", flip ? "rotate-2" : "-rotate-2")} />
        </Tilt>
      </div>
      <PhotoPrint src={service.photo} alt={name} eager={eager} className={cn("bob absolute -top-6 hidden w-36 sm:block", flip ? "right-2 rotate-6" : "left-2 -rotate-6")} />
    </div>
  );
}
