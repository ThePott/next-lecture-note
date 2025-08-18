import fs from "fs"

const P = ({ text }) => <p>{text}</p>

export default function Home() {
  const rootDirectory = process.cwd()
  const fileArray = fs.readdirSync(rootDirectory)
  
  return (
    <div className="border-2 border-amber-300">
      <p>여기는 page</p>
      {fileArray.map((file, index) => <P key={`${file}__${index}`} text={file} />)}
    </div>
  );
}
 