"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, Award, Trophy } from "lucide-react";

import type { Achievement } from "@/data/achievements";
import styles from "./AchievementDetailsModal.module.scss";

interface AchievementDetailsModalProps {
  achievement: Achievement;
  onClose: () => void;
}

export default function AchievementDetailsModal({
  achievement,
  onClose,
}: AchievementDetailsModalProps) {
  const isAward = achievement.type === "win";
  const Icon = isAward ? Trophy : Award;

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="achievement-modal-title"
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Close achievement details"
        >
          <X size={19} />
        </button>

        <div className={styles.content}>
          <div className={styles.imageWrapper}>
            <Image
              src={achievement.image}
              alt={achievement.event}
              fill
              unoptimized
              sizes="(max-width: 650px) 100vw, 820px"
              className={styles.image}
            />
          </div>

          <div className={styles.details}>
            <div className={styles.categoryRow}>
              <span className={styles.category}>{achievement.category}</span>

              <span className={styles.type}>
                <Icon size={14} />
                {isAward ? "Achievement" : "Certification"}
              </span>
            </div>

            <h2 id="achievement-modal-title" className={styles.title}>
              {achievement.event}
            </h2>

            <div className={styles.result}>{achievement.title}</div>

            <div className={styles.section}>
              <h3>About This Achievement</h3>
              <p>{achievement.summary}</p>
            </div>

            {achievement.sampleDetails.filter(
              (detail) =>
                detail.value.trim() &&
                !/to be added|month 20xx|placeholder/i.test(detail.value),
            ).length > 0 && (
              <div className={styles.section}>
                <h3>Additional Information</h3>

                <div className={styles.infoGrid}>
                  {achievement.sampleDetails
                    .filter(
                      (detail) =>
                        detail.value.trim() &&
                        !/to be added|month 20xx|placeholder/i.test(
                          detail.value,
                        ),
                    )
                    .map((detail) => (
                      <div className={styles.infoItem} key={detail.label}>
                        <span>{detail.label}</span>
                        <strong>{detail.value}</strong>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
