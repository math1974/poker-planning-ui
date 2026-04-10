"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Select from "@/components/ui/Select";
import Badge from "@/components/ui/Badge";
import { VotingType } from "@/lib/types";
import { VOTING_TYPE_LABELS } from "@/lib/constants";

interface RoomHeaderProps {
  roomName: string;
  roomEmoji: string;
  onlineCount: number;
  currentType: VotingType;
  onTypeChange: (type: VotingType) => void;
  onLeave: () => void;
}

export default function RoomHeader({
  roomName,
  roomEmoji,
  onlineCount,
  currentType,
  onTypeChange,
  onLeave,
}: RoomHeaderProps) {
  const router = useRouter();

  const typeOptions = Object.entries(VOTING_TYPE_LABELS).map(
    ([value, label]) => ({ value, label })
  );

  const handleBack = () => {
    onLeave();
    router.push("/");
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-sm flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-4">
        <button
          onClick={handleBack}
          className="active:scale-95 transition-transform text-on-surface-variant hover:text-on-surface"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="font-headline font-extrabold text-primary tracking-tighter text-lg flex items-center gap-2">
          <span>{roomEmoji}</span>
          {roomName}
        </h1>
      </div>

      <div className="hidden md:flex items-center gap-4">
        <Select
          options={typeOptions}
          value={currentType}
          onChange={(val) => onTypeChange(val as VotingType)}
        />
        <Badge variant="success">
          <span
            className="material-symbols-outlined text-sm"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            groups
          </span>
          {onlineCount} online
        </Badge>
      </div>

      {/* Mobile type/count */}
      <div className="flex md:hidden items-center gap-2">
        <Badge variant="success">
          <span
            className="material-symbols-outlined text-sm"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            groups
          </span>
          {onlineCount}
        </Badge>
      </div>
    </header>
  );
}
