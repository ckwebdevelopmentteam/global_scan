import { StethoscopeIcon, PlusIcon } from "@phosphor-icons/react/ssr";
import styles from "./medical-guidance-icon.module.css";

export function MedicalGuidanceIcon() {
  return (
    <span className={styles.icon} aria-hidden="true">
      <StethoscopeIcon size={36} weight="duotone" />
      <span className={styles.accent}><PlusIcon size={12} weight="bold" /></span>
    </span>
  );
}
