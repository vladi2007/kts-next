"use client";
import useWindowWidth from "hooks/UseWindowWidth";
import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Text from "../Text";

import styles from "./Header.module.scss";
import headerIcon from "./icons/header_logo.svg";
import headerProfile from "./icons/header_profile.svg";
import headerRecipes from "./icons/header_recipes.svg";

const Header = () => {
  const width = useWindowWidth();
  const navView = useMemo(
    () => (width < 480 ? "p-10" : width < 768 ? "p-14" : "p-16"),
    [width],
  );
  return (
    <div className={styles.header}>
      <div className={styles.header__container}>
        <Link href="/" className={styles.header__logo}>
          <Image
            src={headerIcon}
            alt="header_logo"
            className="header__logo-Image"
          />
          <Text
            view="p-20"
            weight="bold"
            color="primary"
            className="header__logo-text"
          >
            Food Client
          </Text>
        </Link>

        <div className={styles.header__nav}>
          <Link href="/recipes">
            <Text view={navView} color="accent" className="header__nav-item">
              Recipes
            </Text>
          </Link>
          <Text view={navView} color="primary" className="header__nav-item">
            Meals Categories
          </Text>
          <Text view={navView} color="primary" className="header__nav-item">
            Products
          </Text>
          <Text view={navView} color="primary" className="header__nav-item">
            Menu Items
          </Text>
          <Text view={navView} color="primary" className="header__nav-item">
            Meal Planning
          </Text>
        </div>
        <div className={styles.header__profile}>
          <Image
            src={headerRecipes}
            alt="saved"
            className="header__profile-recipes"
          />
          <Image
            src={headerProfile}
            alt="profile"
            className="header__profile-profile"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
