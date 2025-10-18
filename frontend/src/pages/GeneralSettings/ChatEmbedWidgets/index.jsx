import { useState } from "react";
import Sidebar from "@/components/SettingsSidebar";
import { isMobile } from "react-device-detect";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";
import EmbedConfigsView from "./EmbedConfigs";
import EmbedChatsView from "./EmbedChats";

export default function ChatEmbedWidgets() {
  const { t } = useTranslation();
  const [selectedView, setSelectedView] = useState("configs");
  const [showViewModal, setShowViewModal] = useState(false);

  // Mobile view
  if (isMobile) {
    return (
      <WidgetLayout>
        <div className="flex flex-col w-full p-4 mt-4">
          <div
            hidden={showViewModal}
            className="flex flex-col gap-y-4 overflow-y-auto"
          >
            <div className="text-theme-text-primary flex items-center gap-x-2">
              <p className="text-lg font-medium">Chat Embed</p>
            </div>
            <WidgetList
              selectedView={selectedView}
              handleClick={(view) => {
                setSelectedView(view);
                setShowViewModal(true);
              }}
            />
          </div>
          {showViewModal && (
            <div className="fixed top-0 left-0 w-full h-full bg-sidebar z-30">
              <div className="flex flex-col h-full">
                <div className="flex items-center p-4 border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      setShowViewModal(false);
                      setSelectedView("");
                    }}
                    className="text-white/60 hover:text-white transition-colors duration-200"
                  >
                    <div className="flex items-center text-sky-400 gap-x-1">
                      <CaretLeft size={20} />
                      <div className="text-sm">Back</div>
                    </div>
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-4">
                  <div className="bg-theme-bg-secondary text-white rounded-xl p-4 overflow-y-auto">
                    {selectedView === "configs" ? (
                      <EmbedConfigsView />
                    ) : (
                      <EmbedChatsView />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </WidgetLayout>
    );
  }

  // Tablet & Desktop view
  return (
    <WidgetLayout>
      <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 mt-4">
        {/* Sidebar for widgets list - Hidden on small tablets, visible on large tablets and desktop */}
        <div className="lg:flex flex-col lg:min-w-[280px] xl:min-w-[320px] h-auto lg:h-[calc(100vh-120px)] hidden">
          <div className="flex-none mb-4">
            <div className="text-theme-text-primary flex items-center gap-x-2">
              <p className="text-lg font-medium">Chat Embed</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 pb-4">
            <div className="space-y-4">
              <WidgetList
                selectedView={selectedView}
                handleClick={setSelectedView}
              />
            </div>
          </div>
        </div>

        {/* Main content area */}
        <div className="flex-1 flex flex-col gap-y-4">
          {/* Mobile menu button for tablets */}
          <div className="lg:hidden flex items-center justify-between mb-2">
            <div className="text-theme-text-primary flex items-center gap-x-2">
              <p className="text-lg font-medium">Chat Embed</p>
            </div>
            <WidgetList
              selectedView={selectedView}
              handleClick={setSelectedView}
            />
          </div>

          <div className="bg-theme-bg-secondary text-white rounded-xl flex-1 p-4 overflow-y-auto">
            {selectedView === "configs" ? (
              <EmbedConfigsView />
            ) : (
              <EmbedChatsView />
            )}
          </div>
        </div>
      </div>
    </WidgetLayout>
  );
}

function WidgetLayout({ children }) {
  return (
    <div
      id="workspace-widget-settings-container"
      className="w-screen h-screen overflow-hidden bg-theme-bg-container flex flex-col md:flex-row"
    >
      <Sidebar />
      <div
        className="relative flex-1 md:mx-2 md:my-4 md:rounded-[16px] w-full h-full flex overflow-auto"
      >
        {children}
      </div>
    </div>
  );
}

function WidgetList({ selectedView, handleClick }) {
  const views = {
    configs: {
      title: "Widgets",
    },
    chats: {
      title: "History",
    },
  };

  return (
    <div
      className={`bg-theme-bg-secondary text-white rounded-xl ${
        isMobile ? "w-full" : "w-full lg:w-auto"
      }`}
    >
      {Object.entries(views).map(([view, settings], index) => (
        <div
          key={view}
          className={`py-3 px-4 flex items-center justify-between ${
            index === 0 ? "rounded-t-xl" : ""
          } ${
            index === Object.keys(views).length - 1
              ? "rounded-b-xl"
              : "border-b border-white/10"
          } cursor-pointer transition-all duration-300 hover:bg-theme-bg-primary ${
            selectedView === view ? "bg-white/10 light:bg-theme-bg-sidebar" : ""
          } ${isMobile ? "text-base" : "text-sm"}`}
          onClick={() => handleClick?.(view)}
        >
          <div className={`font-light ${isMobile ? "text-base" : "text-sm"}`}>
            {settings.title}
          </div>
          <CaretRight
            size={isMobile ? 16 : 14}
            weight="bold"
            className="text-theme-text-secondary"
          />
        </div>
      ))}
    </div>
  );
}
