import { servicesMega, areasMega } from "@/lib/nav";
import { HeaderClient } from "./HeaderClient";

/** Server wrapper — nav data stays off the client JS bundle. */
export function Header() {
  return <HeaderClient services={servicesMega()} areas={areasMega(24)} />;
}
