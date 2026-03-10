"use client";
import React from "react";
import Image from "next/image";
import styles from "./Pagination.module.scss";

import { type PaginationProps } from "./types/Paginiation";

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  pageCount,
  onPageChange,
}) => {
  if (pageCount <= 1) return null;

  const getPages = () => {
    const pages: number[] = [];

    for (let i = 1; i <= pageCount; i++) pages.push(i);

    return Array.from(new Set(pages));
  };
  const pages = getPages();
  return (
    <div className={styles.pagination}>
      <button
        className={`${styles.arrow} ${currentPage === 1 ? styles.disabled : ""}`}
        onClick={() => currentPage > 1 && onPageChange(currentPage - 1)}
      >
        <Image width={32} height={32} src="/arrow-left.svg" alt="prev" />
      </button>
      <div style={{ display: "flex" }}>
        {pages.map((p, idx) => (
          <button
            key={idx}
            className={`${styles.page} ${p === currentPage ? styles.active : ""}`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}
      </div>
      <button
        className={`${styles.arrow} ${currentPage === pageCount ? styles.disabled : ""}`}
        onClick={() => currentPage < pageCount && onPageChange(currentPage + 1)}
      >
        <Image width={32} height={32} src="/arrow-right.svg" alt="next" />
      </button>
    </div>
  );
};

export default Pagination;
