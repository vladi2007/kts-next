"use client";
import React, { useCallback, useMemo } from "react";
import type { ImageFormat, RecipeData } from "types/Recipes";

import Button from "../Button";
import Text from "../Text";
import Image from "next/image";
import styles from "./Card.module.scss";
import { useSavedRecipe } from "./hooks/useSavedRecipe";
export type CardProps = {
  callories?: string;
  className?: string;

  image: ImageFormat;

  captionSlot?: React.ReactNode;

  title: React.ReactNode;

  subtitle: React.ReactNode;

  contentSlot?: React.ReactNode;

  onClick?: React.MouseEventHandler;

  actionSlot?: React.ReactNode;

  recipe: RecipeData;
};

const Card: React.FC<CardProps> = ({
  className,
  image,
  captionSlot,
  title,
  subtitle,
  contentSlot,
  onClick,
  recipe,
  callories,
}) => {
  const { isSaved, toggleSaved } = useSavedRecipe(recipe);

  const handleSave = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      toggleSaved();
    },
    [toggleSaved],
  );
  const classnames = useMemo(
    () => `${styles.card} ${className || ""}`,
    [className],
  );
  return (
    <div className={classnames} onClick={onClick}>
      <Image
        width={image?.width}
        height={image?.height}
        src={image.url}
        alt="card-image"
        className={styles.card__image}
        style={{ maxWidth: "100%", height: "auto" }}
      />

      <div className={styles.card__content}>
        <div className={styles.card__body} style={{ gap: 8 }}>
          {captionSlot && (
            <Text
              className="padding-bottom"
              tag="p"
              color="secondary"
              view="p-14"
            >
              {captionSlot}
            </Text>
          )}
          {subtitle && (
            <div className={styles.card__time}>
              <Image
                width={16}
                height={16}
                alt="card_time"
                className={styles.time__icon}
                src="/recipe_time_icon.svg"
              />
              <Text
                tag="p"
                data-testid="text"
                className={styles.card__subtitle}
                color="secondary"
                view="p-16"
              >
                {subtitle}
              </Text>
            </div>
          )}
          {title && (
            <Text
              tag="p"
              data-testid="text"
              className={`${styles.card__title} padding-bottom`}
              weight="bold"
              view="p-20"
              color="primary"
            >
              {title}
            </Text>
          )}
        </div>
        <div className={styles.card__button}>
          {contentSlot && (
            <Text tag="p" weight="normal" view="p-16" color="secondary">
              {contentSlot}
            </Text>
          )}
        </div>
        <div className={styles.card__footer}>
          <Text view="p-18" color="accent">
            {callories}
          </Text>
          <Button onClick={handleSave}>{isSaved ? "Saved" : "Save"}</Button>
        </div>
      </div>
    </div>
  );
};

export default Card;
