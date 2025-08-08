import Image from "next/image";

export default function Home() {
  // const projectUrl = process.cwd()
  
  // console.log(process.cwd())
  // const filename = String(__filename)
  // const result = filename.replace("/ROOT", "")
  // console.log(`${process.cwd()}${result}`)
  console.log(__dirname)
  // const later = 
  // console.log(filename)
  // console.log(`${process.cwd()}/${later}`)

  // console.log(__filename)
  return (
    <div className="border-2 border-amber-300">
      <p>여기는 page</p>
    </div>
  );
}
