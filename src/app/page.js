import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className="flex-container">
      <div className="flex-item1">Header</div>
      <div className="flex-item2">
        <div className="article">Article</div>
        <div className="aside">Aside</div>
        <div className="nav">Nav</div>

      </div>

      <div className="flex-item3">Footer</div>
      
    </div>
  );
} 
