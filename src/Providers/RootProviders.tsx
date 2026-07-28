import { TooltipProvider } from "@/components/ui/tooltip";
import React from "react";
import { ReactQueryClientProvider } from "./react-query/ReactQueryClientProvider";
import UserFooterMain from "@/components/partials/footer/user-footer-main";
import UserMainHeder from "@/components/partials/header/user-header-main";

type Props = {
  children: React.ReactNode;
};

const RootProviders = ({ children }: Props) => {
  return (
    <main>
      <TooltipProvider>
        <ReactQueryClientProvider>
          <div className="min-h-screen bg-slate-50 text-slate-950">
            <UserMainHeder />
            {children}
            <UserFooterMain />
          </div>
        </ReactQueryClientProvider>
      </TooltipProvider>
    </main>
  );
};

export default RootProviders;
