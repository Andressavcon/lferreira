import styles from "./Header.module.css";
import Container from "../layout/Container";
import Nav from "./Nav";
import Logo from "./Logo";
import LanguageSwitcher from "../LanguageSwitcher";

export default function Header() {
	return (
		<header className={styles.header}>
			<Container className={styles.inner}>
				<Logo />

				<div className="flex items-center gap-2 md:gap-6 lg:flex-row-reverse">
					<div className={`${styles.langButton} hidden lg:block`}>
						<LanguageSwitcher />
					</div>

					<Nav />
				</div>
			</Container>
		</header>
	);
}
