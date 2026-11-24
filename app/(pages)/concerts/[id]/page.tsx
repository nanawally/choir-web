"use client";

import { use, useCallback, useEffect, useRef, useState } from "react";
import { useConcertEditor } from "../../../hooks/useConcertEditor";
import dynamic from "next/dynamic";
import LoadingSpinner from "../../../components/LoadingSpinner";

const GridCanvas = dynamic(
  () => import("../../../components/concert/GridCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    ),
  },
);
import RosterPanel from "../../../components/concert/RosterPanel";
import RosterModal from "../../../components/concert/RosterModal";
import FormationBar from "../../../components/concert/FormationBar";
import VoiceGroupPanel from "../../../components/concert/VoiceGroupPanel";
import SetlistDrawer, {
  SetlistNavButtons,
} from "../../../components/concert/SetlistDrawer";
import EditSetlistModal from "../../../components/concert/EditSetlistModal";
import Link from "next/link";
import {
  ArrowBigLeft,
  CirclePile,
  Shapes,
  SquareMenu,
  UsersRound,
} from "lucide-react";
import { useTranslation } from "../../../lib/LanguageContext";
import { usePermissions } from "../../../lib/usePermissions";
import NotFound from "../../../components/NotFound";
import AccessDenied from "../../../components/AccessDenied";

const DRAWER_WIDTH = 288; // w-72 = 18rem = 288px

export default function ConcertEditor({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { t } = useTranslation();
  const { canView, canEdit, canDelete, loaded } = usePermissions();
  const editor = useConcertEditor(id);
  const leftOpen = editor.showSetlist || editor.showChorists;
  const rightOpen = editor.showFormations || editor.showVoiceGroups;

  // Track full window size (the "virtual" coordinate space)
  const [windowSize, setWindowSize] = useState({ width: 1600, height: 734 });
  const isDesktop = windowSize.width >= 768; // md breakpoint

  useEffect(() => {
    function onResize() {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    }
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Measure the canvas container so button strips can take their natural width
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const [canvasWidth, setCanvasWidth] = useState(windowSize.width);

  const updateCanvasWidth = useCallback(() => {
    if (canvasContainerRef.current) {
      setCanvasWidth(canvasContainerRef.current.clientWidth);
    }
  }, []);

  useEffect(() => {
    const el = canvasContainerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => updateCanvasWidth());
    ro.observe(el);
    updateCanvasWidth(); // measure immediately
    return () => ro.disconnect();
  }, [updateCanvasWidth, loaded]);

  const canvasHeight = windowSize.height;

  // Scale factor: how much to shrink the virtual space to fit
  const scale = canvasWidth / windowSize.width;

  if (!loaded) return <div className="relative h-screen flex items-center justify-center"><LoadingSpinner /></div>;
  if (!canView("concerts")) return <div className="flex min-h-screen"><AccessDenied /></div>;

  if (editor.notFound) {
    return (
      <div className="flex min-h-screen">
        <NotFound />
      </div>
    );
  }

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Left drawer */}
      {!isDesktop && (
        <div
          className={`absolute inset-0 bg-overlay z-10 transition-opacity duration-300 ease-in-out ${leftOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          onClick={() => {
            editor.setShowSetlist(false);
            editor.setShowChorists(false);
          }}
        />
      )}
      <div
        className={`absolute top-0 left-0 w-72 h-full bg-surface shadow-lg flex flex-col z-20 transition-transform duration-300 ease-in-out ${leftOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex-1 overflow-y-auto p-4">
          {editor.showSetlist && (
            <SetlistDrawer
              concertSongs={editor.concertSongs}
              activeConcertSongId={editor.activeConcertSongId}
              onSelectSong={editor.handleSelectConcertSong}
              onEditSetlist={() => editor.setShowEditSetlist(true)}
              getFormationsForSong={editor.getFormationsForSong}
              activeFormationId={editor.activeFormationId}
              onSelectFormation={editor.handleSelectFormation}
              onReorderFormations={editor.handleReorderFormations}
              canEdit={canEdit("concerts")}
            />
          )}
          {editor.showChorists && (
            <RosterPanel
              chorists={editor.rosterChorists}
              allChorists={editor.allChorists}
              placedIds={editor.placedIds}
              onPlace={editor.handlePlace}
              onRemove={editor.handleRemove}
              hiddenIds={editor.hiddenIds}
              onToggleHidden={editor.handleToggleHidden}
              onEditRoster={() => editor.setShowRosterModal(true)}
            />
          )}
        </div>
        {editor.showSetlist && (
          <SetlistNavButtons
            onPrev={editor.handlePrevFormation}
            onNext={editor.handleNextFormation}
            hasPrev={editor.hasPrevFormation}
            hasNext={editor.hasNextFormation}
          />
        )}
      </div>

      {/* Grid area — offset by open drawers on desktop, full-width on mobile */}
      <div
        className="absolute overflow-hidden flex"
        style={{
          top: 0,
          bottom: 0,
          left: isDesktop && leftOpen ? DRAWER_WIDTH : 0,
          right: isDesktop && rightOpen ? DRAWER_WIDTH : 0,
          transition: "left 300ms ease-in-out, right 300ms ease-in-out",
        }}
      >
        {/* Left toggle buttons — sits beside the canvas, not on top */}
        <div className="flex flex-col gap-2 p-2 pt-4 shrink-0">
          <Link
            href="/concerts"
            className="bg-surface rounded-lg shadow p-2 hover:bg-surface-alt text-center text-sm"
            title={t("concerts.backToConcerts")}
          >
            <ArrowBigLeft size={20} />
          </Link>
          {canView("concerts") && (
            <button
              className="bg-surface rounded-lg shadow p-2 hover:bg-surface-alt"
              onClick={() => {
                editor.setShowSetlist(!editor.showSetlist);
                editor.setShowChorists(false);
              }}
            >
              <SquareMenu size={20} />
            </button>
          )}
          {canEdit("concerts") && (
            <button
              className="bg-surface rounded-lg shadow p-2 hover:bg-surface-alt"
              onClick={() => {
                editor.setShowChorists(!editor.showChorists);
                editor.setShowSetlist(false);
              }}
            >
              <UsersRound size={20} />
            </button>
          )}
        </div>

        {/* Canvas container — fills remaining space */}
        <div
          ref={canvasContainerRef}
          className="flex-1 min-w-0 overflow-hidden relative"
        >
          {/* Concert name — centered above the grid */}
          {editor.concertName && (
            <div className="absolute top-1 left-1/2 -translate-x-1/2 z-10 text-sm font-medium text-muted">
              {editor.concertName}
            </div>
          )}
          <GridCanvas
            chorists={editor.rosterChorists}
            allChorists={editor.allChorists}
            placements={editor.placements}
            setPlacements={editor.setPlacements}
            selectedIds={editor.selectedIds}
            setSelectedIds={editor.setSelectedIds}
            activeGroupId={editor.activeGroupId}
            voiceGroups={editor.voiceGroups}
            assignments={editor.assignments}
            highlightPartId={editor.highlightPartId}
            onRemove={editor.handleRemove}
            formationName={editor.formationName}
            hiddenIds={editor.hiddenIds}
            rowSizes={editor.rowSizes}
            canvasWidth={canvasWidth}
            canvasHeight={canvasHeight}
            scale={scale}
            virtualWidth={windowSize.width}
            virtualHeight={windowSize.height}
            activeFormationId={editor.activeFormationId}
            songName={editor.concertSongs.find((s) => s.id === editor.activeConcertSongId)?.name ?? null}
            onUndo={editor.undo}
            onRedo={editor.redo}
            canUndo={editor.canUndo}
            canRedo={editor.canRedo}
            autoSaveStatus={editor.autoSaveStatus}
            canEdit={canEdit("concerts")}
          />
        </div>

        {/* Right toggle buttons — sits beside the canvas, not on top */}
        <div className="flex flex-col gap-2 p-2 pt-4 shrink-0">
          {canEdit("concerts") && (
            <button
              className={`rounded-lg shadow p-2 hover:bg-surface-alt ${editor.showFormations ? "bg-primary-light" : "bg-surface"}`}
              onClick={() => {
                editor.setShowFormations(!editor.showFormations);
                editor.setShowVoiceGroups(false);
              }}
              title={t("formations.formations")}
            >
              <CirclePile size={20} />
            </button>
          )}
          {canView("concerts") && (
            <button
              className={`rounded-lg shadow p-2 hover:bg-surface-alt ${editor.showVoiceGroups ? "bg-primary-light" : "bg-surface"}`}
              onClick={() => {
                editor.setShowVoiceGroups(!editor.showVoiceGroups);
                editor.setShowFormations(false);
              }}
              title={t("voiceGroups.title")}
            >
              <Shapes size={20} />
            </button>
          )}
        </div>
      </div>

      {/* Right drawer */}
      {!isDesktop && (
        <div
          className={`absolute inset-0 bg-overlay z-10 transition-opacity duration-300 ease-in-out ${rightOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          onClick={() => { editor.setShowFormations(false); editor.setShowVoiceGroups(false); }}
        />
      )}
      <div
        className={`absolute top-0 right-0 w-72 h-full bg-surface shadow-lg p-4 overflow-y-auto z-20 transition-transform duration-300 ease-in-out ${rightOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {editor.showFormations && (
          <FormationBar
            concertId={id}
            placements={editor.placements}
            onLoad={editor.handleLoad}
            onSelectFormation={editor.handleSelectFormation}
            onFormationNameChange={editor.setFormationName}
            songFormationIds={editor.songFormationIds}
            activeConcertSongId={editor.activeConcertSongId}
            onSongFormationsChange={editor.updateSongFormationIds}
            rowSizes={editor.rowSizes}
            onRowSizesChange={editor.setRowSizes}
            onClampPlacements={editor.handleClampPlacements}
            activeFormationId={editor.activeFormationId}
            onActiveFormationIdChange={editor.setActiveFormationId}
            formationName={editor.formationName}
            formations={editor.formations}
            onFormationsChange={editor.setFormations}
            onDeleteOrUnlinkFormation={editor.handleDeleteOrUnlinkFormation}
            canDelete={canDelete("concerts")}
          />
        )}
        {editor.showVoiceGroups && (
          <VoiceGroupPanel
            activeGroupId={editor.activeGroupId}
            onSelectGroup={editor.handleSelectGroup}
            voiceGroups={editor.voiceGroups}
            setVoiceGroups={editor.setVoiceGroups}
            highlightPartId={editor.highlightPartId}
            onHighlightPart={editor.setHighlightPartId}
            canEdit={canEdit("concerts")}
          />
        )}
      </div>
      {/* Bottom navigation bar — visible when a formation is selected and setlist drawer is closed */}
      {!editor.showSetlist && editor.activeFormationId && (
        <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center gap-4 py-2 bg-surface/90 border-t border-border">
          <span className="text-sm font-medium text-foreground">
            {
              editor.concertSongs.find(
                (s) => s.id === editor.activeConcertSongId,
              )?.name
            }
          </span>
          <SetlistNavButtons
            onPrev={editor.handlePrevFormation}
            onNext={editor.handleNextFormation}
            hasPrev={editor.hasPrevFormation}
            hasNext={editor.hasNextFormation}
            className="flex gap-2"
          />
          <span className="text-sm text-foreground">
            {editor.formationName}
          </span>
        </div>
      )}

      {editor.showRosterModal && canEdit("concerts") && (
        <RosterModal
          onClose={() => editor.setShowRosterModal(false)}
          chorists={editor.sortedChorists}
          rosterIds={editor.rosterIds}
          onSave={editor.handleSaveRoster}
        />
      )}

      {editor.showEditSetlist && canEdit("concerts") && (
        <EditSetlistModal
          concertId={id}
          catalogSongs={editor.catalogSongs}
          concertSongs={editor.concertSongs}
          onSongsChange={editor.setConcertSongs}
          onClose={() => editor.setShowEditSetlist(false)}
        />
      )}
    </div>
  );
}
