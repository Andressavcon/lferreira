"use client";

import { useState } from "react";
import { FaDeezer, FaInstagram, FaSpotify, FaYoutube } from "react-icons/fa";
import { SiApplemusic } from "react-icons/si";
import { PiMapPinFill } from "react-icons/pi";
import { IoMail } from "react-icons/io5";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

import Container from "../layout/Container";
import BackgroundImage from "../layout/BackgroundImage";
import { Button } from "../ui";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xzdpopkq";

export default function Contact() {
	const t = useTranslations("contact");
	const bgImage = "/media/gallery/6.jpg";

	const [formData, setFormData] = useState({
		name: "",
		email: "",
		subject: "",
		message: "",
	});

	const [status, setStatus] = useState<
		"idle" | "loading" | "success" | "error"
	>("idle");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setStatus("loading");
		try {
			const response = await fetch(FORMSPREE_ENDPOINT, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify(formData),
			});
			if (!response.ok) throw new Error("Error");
			setStatus("success");
			setFormData({ name: "", email: "", subject: "", message: "" });
		} catch {
			setStatus("error");
		}
	};

	const handleChange = (
		e: React.ChangeEvent<
			HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
		>
	) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	return (
		<main className="relative min-h-svh">
			<BackgroundImage
				src={bgImage}
				imageOpacity={0.3}
				overlayOpacity={0.4}
				objectPosition="60% center"
			/>

			<Container
				title={t("title")}
				paddingTop={true}
				className="pb-20"
			>
				<div className="relative z-10 flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 lg:gap-32 mt-8 lg:mt-16">
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="space-y-10"
					>
						<div className="space-y-6 text-base lg:text-lg text-zinc-400 font-light">
							<a
								href="mailto:contatolferreiralive@gmail.com"
								className="flex items-center gap-4 hover:text-white transition-colors group"
							>
								<div className="w-10 h-10 shrink-0 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-all">
									<IoMail size={18} />
								</div>
								<span className="break-all lg:break-normal">
									contatolferreiralive@gmail.com
								</span>
							</a>

							<div className="flex items-center gap-4">
								<div className="w-10 h-10 shrink-0 rounded-full bg-white/5 flex items-center justify-center">
									<PiMapPinFill size={18} />
								</div>
								Santa Catarina, BR
							</div>
						</div>

						<div className="flex justify-center lg:justify-start items-center gap-6 pt-6 border-t border-white/5">
							{[
								{
									name: "Instagram",
									icon: <FaInstagram />,
									href: "https://www.instagram.com/lferreiralive/",
								},
								{
									name: "YouTube",
									icon: <FaYoutube />,
									href: "https://www.youtube.com/@lferreiralive",
								},
								{
									name: "Spotify",
									icon: <FaSpotify />,
									href: "https://open.spotify.com/artist/6fRJBaRKnWBjZaDulWEvAZ",
								},
								{
									name: "Deezer",
									icon: <FaDeezer />,
									href: "https://link.deezer.com/s/321cRYUuFpoVvNH2w8IqC",
								},
								{
									name: "Apple Music",
									icon: <SiApplemusic />,
									href: "https://music.apple.com/us/artist/lferreira/1255992554",
								},
							].map((social) => (
								<a
									key={social.name}
									aria-label={social.name}
									href={social.href}
									target="_blank"
									rel="noopener noreferrer"
									className="text-zinc-500 hover:text-white transition-all transform hover:scale-110"
								>
									{social.icon}
								</a>
							))}
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6 }}
					>
						<form
							onSubmit={handleSubmit}
							className="w-full space-y-6 bg-black/40 backdrop-blur-md p-4 lg:p-8 rounded-3xl border border-white/5 shadow-2xl"
						>
							<div className="space-y-4">
								<label htmlFor="contact-name" className="sr-only">
									{t("name")}
								</label>
								<input
									id="contact-name"
									type="text"
									name="name"
									autoComplete="name"
									placeholder={t("name")}
									value={formData.name}
									onChange={handleChange}
									required
									className="w-full bg-transparent border-b border-white/10 py-2 text-white placeholder-zinc-500 focus:border-white focus:outline-none transition-all font-light"
								/>

								<label htmlFor="contact-email" className="sr-only">
									{t("email")}
								</label>
								<input
									id="contact-email"
									type="email"
									name="email"
									autoComplete="email"
									placeholder={t("email")}
									value={formData.email}
									onChange={handleChange}
									required
									className="w-full bg-transparent border-b border-white/10 py-2 text-white placeholder-zinc-500 focus:border-white focus:outline-none transition-all font-light"
								/>

								<div className="relative border-b border-white/10">
									<label htmlFor="contact-subject" className="sr-only">
										{t("options.title")}
									</label>
									<select
										id="contact-subject"
										name="subject"
										value={formData.subject}
										onChange={handleChange}
										required
										className="w-full bg-transparent py-2 text-zinc-400 focus:text-white focus:outline-none transition-all font-light appearance-none relative z-10"
									>
										<option value="" disabled className="bg-zinc-900">
											{t("options.title")}
										</option>
										<option value={t("options.fan")} className="bg-zinc-900">
											{t("options.fan")}
										</option>
										<option
											value={t("options.musician")}
											className="bg-zinc-900"
										>
											{t("options.musician")}
										</option>
										<option
											value={t("options.booking")}
											className="bg-zinc-900"
										>
											{t("options.booking")}
										</option>
										<option
											value={t("options.press")}
											className="bg-zinc-900"
										>
											{t("options.press")}
										</option>
										<option
											value={t("options.other")}
											className="bg-zinc-900"
										>
											{t("options.other")}
										</option>
									</select>
									<div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500 text-xs text-[8px]">
										▼
									</div>
								</div>

								<label htmlFor="contact-message" className="sr-only">
									{t("message")}
								</label>
								<textarea
									id="contact-message"
									name="message"
									placeholder={t("message")}
									rows={2}
									value={formData.message}
									onChange={handleChange}
									required
									className="w-full resize-none bg-transparent border-b border-white/10 py-2 text-white placeholder-zinc-500 focus:border-white focus:outline-none transition-all font-light"
								/>
							</div>

							<div className="pt-1">
								<Button
									type="submit"
									disabled={status === "loading"}
									className="w-full lg:w-auto px-10 py-2 border border-white/10 bg-white/5 hover:bg-white hover:text-black transition-all duration-500 uppercase tracking-[0.3em] text-[10px]"
								>
									{status === "loading" ? t("sending") : t("send")}
								</Button>
							</div>

							<div role="status">
								{status === "success" && (
									<p className="text-[10px] text-green-400 tracking-widest uppercase animate-pulse pt-2">
										{t("messageSuccess")}
									</p>
								)}
								{status === "error" && (
									<p className="text-[10px] text-red-400 tracking-widest uppercase pt-2">
										{t("messageError")}
									</p>
								)}
							</div>
						</form>
					</motion.div>
				</div>
			</Container>
		</main>
	);
}
