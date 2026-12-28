import Link from "next/link";
import Image from "next/image";

const SocialIcons = () => {
  return (
    <div className="fixed left-8 bottom-14 -translate-x-1/2 flex flex-col gap-4 z-30 opacity-100 overflow-visible">
      <Link
        href="https://www.instagram.com/yatiken.it/?utm_source=waios&utm_campaign=ig_links_cta_test_ni"
        className=" rounded-full shadow-lg border border-white/50 text-black hover:scale-125  transition"
        target="_blank"
      >
        <Image
          src={"/social-icons/Instagram.png"}
          width={30}
          height={30}
          alt={"instagram"}
        />
      </Link>
      <Link
        href="https://www.facebook.com/yatiken"
        className=" rounded-full shadow-lg border border-white/50 text-black hover:scale-125  transition"
        target="_blank"
      >
        <Image
          src={"/social-icons/Facebook.png"}
          width={30}
          height={30}
          alt={"facebook"}
        />
      </Link>
      <Link
        href="https://www.linkedin.com/company/yatiken/posts/?feedView=all"
        className="rounded-full shadow-lg border border-white/50 text-black hover:scale-125  transition"
        target="_blank"
      >
        <Image
          src={"/social-icons/LinkedIn.png"}
          width={30}
          height={30}
          alt={"linkedin"}
        />
      </Link>
      <Link
        href="https://x.com/Yatiken_"
        className="rounded-full shadow-lg border border-white/50  text-black hover:scale-125  transition"
        target="_blank"
      >
        <Image
          src={"/social-icons/X.png"}
          width={30}
          height={30}
          alt={"twitter"}
        />
      </Link>
    </div>
  );
};

export default SocialIcons;
