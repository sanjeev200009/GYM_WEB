import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

const mainPages = ["Home", "About Us", "Services"];
const morePages = ["Blog", "FAQ", "Event", "Team"];
const utilityPages = ["Style Guide", "Licenses", "Changelog"];

export function FooterSection() {
  return (
    <footer className="w-full border-t border-[rgba(255,255,255,0.08)] bg-[#0c0e12]">
      <div className="mx-auto w-full max-w-[1240px] px-6 pt-16 pb-10">
        <div className="flex items-start gap-[80px]">
          <div className="flex max-w-[280px] flex-col gap-6">
            <p className="text-[15px] leading-[24px] text-[#888]">
              Our passion is to focus on the ideal and creating plan just for
              you.
            </p>

            <div className="flex flex-col gap-3">
              <span className="text-[14px] leading-[20px] font-semibold text-white">
                Follow Us:
              </span>
              <div className="flex gap-3">
                {[SiFacebook, SiInstagram, SiX].map((Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    className="flex h-[36px] w-[36px] items-center justify-center rounded-full border border-[rgba(255,255,255,0.15)] text-[#888] transition-all duration-200 hover:border-[#d5a310] hover:text-white"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1" />

          <div className="flex gap-[80px]">
            <div className="flex flex-col gap-5">
              <span className="text-[15px] leading-[22px] font-semibold text-white">
                Main Pages
              </span>
              <ul className="flex flex-col gap-3">
                {mainPages.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[14px] leading-[22px] whitespace-nowrap text-[#888] transition-colors duration-200 hover:text-[#d5a310]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <span className="text-[15px] leading-[22px] font-semibold text-white">
                More Pages
              </span>
              <ul className="flex flex-col gap-3">
                {morePages.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[14px] leading-[22px] whitespace-nowrap text-[#888] transition-colors duration-200 hover:text-[#d5a310]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-5">
              <span className="text-[15px] leading-[22px] font-semibold text-white">
                Utility Pages
              </span>
              <ul className="flex flex-col gap-3">
                {utilityPages.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[14px] leading-[22px] whitespace-nowrap text-[#888] transition-colors duration-200 hover:text-[#d5a310]"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-[rgba(255,255,255,0.08)]">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 py-5">
          <span className="text-[13px] leading-[20px] text-[#555]">
            © 2024 Conceptual Agency
          </span>
          <span className="text-[13px] leading-[20px] text-[#555]">
            Powered by Webflow
          </span>
        </div>
      </div>
    </footer>
  );
}
