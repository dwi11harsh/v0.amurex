import {
  ConnectDocsOrNotionPopup,
  Navbar,
  ShowOnboardingFlow,
  StarButton,
  CheckHasGmailEnabled,
  CheckHasGoogleDocsEnabled,
  CheckHasMeetingsEnabled,
  CheckHasNotionEnabled,
  CheckHasObsidianEnabled,
  InputArea,
  SearchResultsComp,
  SuggestedPrompts,
} from "@repo/ui/components";

import { CheckSearchInitiated } from "@repo/web/components";
import Image from "next/image";

const AISearch = (): JSX.Element => {
  return (
    <>
      <Navbar />
      <CheckSearchInitiated>
        <div className="fixed top-4 right-4 z-50">
          <StarButton />
        </div>
        <ShowOnboardingFlow />
        <div className="p-3 md:p-6 max-w-7xl mx-auto w-full">
          <ConnectDocsOrNotionPopup />
          <div className="bg-[#09090A] rounded-lg border border-zinc-800 relative">
            <div className="p-4 md:p-6 border-b border-zinc-800">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="text-[#9334E9]">
                    <Image
                      width={20}
                      height={20}
                      src="/chat-centered-dots.svg"
                      alt="Chat Icon"
                      className="h-5 w-5"
                    />
                  </div>
                  <h1 className="text-xl md:text-2xl font-medium text-white">
                    Hi! I&apos;m Amurex - your AI assistant for work and life.
                  </h1>
                </div>
                <div className="flex flex-col gap-2 w-full md:w-auto">
                  <div className="grid grid-cols-2 md:grid-cols-3 items-center gap-2">
                    {/* First row with Google Docs, Meetings, and Notion */}
                    <CheckHasGoogleDocsEnabled />
                    <CheckHasMeetingsEnabled />
                    {/* Notion button */}
                    <CheckHasNotionEnabled />
                  </div>

                  {/* Second row with Obsidian and Gmail */}
                  <div className="grid grid-cols-2 md:grid-cols-3 items-center gap-2">
                    {/* Obsidian button */}
                    <CheckHasObsidianEnabled />
                    {/* Gmail button */}
                    <CheckHasGmailEnabled />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 md:p-6 space-y-6">
              <div className="w-full">
                <InputArea className="w-full" />
                <SuggestedPrompts />
              </div>

              <SearchResultsComp />
            </div>
          </div>
        </div>
      </CheckSearchInitiated>
    </>
  );
};

export default AISearch;
