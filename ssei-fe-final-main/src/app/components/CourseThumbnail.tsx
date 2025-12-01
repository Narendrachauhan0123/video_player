
"use client";
import { MOODLE_TOKEN } from "api";
import Image from "next/image";

interface Props {
  fileUrl: string;
}

export default function CourseThumbnail({ fileUrl }: Props) {
  if (!fileUrl) {
    return null;
  }
  
  const signedUrl = `${fileUrl}?token=${MOODLE_TOKEN}`;

  return (
    <Image
      src={signedUrl}
      alt="Course thumbnail"
      fill
       className="object-cover rounded-xl"
    />
  );
}
