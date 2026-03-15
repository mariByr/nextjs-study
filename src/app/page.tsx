import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <ul>
        <li>
          <Link href="/createCars">create cars</Link>
        </li>
      </ul>
    </div>
  )
}
