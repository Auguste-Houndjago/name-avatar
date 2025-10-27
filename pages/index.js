import Head from "next/head";
import AvatarCard from "../components/AvatarCard";
import { AVAILABLE_AVATARS } from "../config/availableAvatars";

export default function Home() {
  return (
    <div className="p-5">
      <Head>
        <title>Name Avatar</title>
        <link rel="icon" href="/favicon.ico" />
        <meta name="description" content="Create an avatar for your name" />
      </Head>
      <div className="text-center">
        <div className="sm:text-3xl sm:text-center text-left text-2xl title-font mb-4 text-black">
          <div className="font-bold">Name Avatar</div>
          <div className="text-sm mt-3 pb-6 font-semibold text-[#317EFB]">
            Create an avatar for your name
          </div>
        </div>
        <div className="my-3 p-4">
          <div className="flex gap-4 flex-wrap space-x-2 -m-4">
            {AVAILABLE_AVATARS.map((avatar) => (
              <AvatarCard
                key={avatar.id}
                href={avatar.href}
                title={avatar.title}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
