import * as React from "react"
import { Helmet } from "react-helmet"

import "../styles/policy.css"

// アプリのプライバシーポリシーなど、文書のページの骨格。文面はアプリごとのページから渡す。
// アプリとストアから直接開くページなので、紹介ページと同じく記事一覧・RSS・サイトマップ
// には載せず（gatsby-config）、検索エンジンにも noindex を返す。
const Block = ({ block }) => {
  // 文字列にも link という古い関数があるので、先に文字列かどうかを見る
  if (typeof block === "string") return <p>{block}</p>
  if (block.subheading) return <h3>{block.subheading}</h3>
  if (block.list) {
    return (
      <ul>
        {block.list.map(item => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }
  return (
    <p>
      <a href={block.link}>{block.label || block.link}</a>
    </p>
  )
}

const PolicyPage = ({ copy }) => {
  const title = `${copy.app} ${copy.title}`

  return (
    <main className="policy">
      <Helmet htmlAttributes={{ lang: "ja" }}>
        <title>{title}</title>
        <meta name="description" content={copy.description} />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={copy.description} />
        <meta property="og:type" content="website" />
      </Helmet>

      <p className="policy-app">{copy.app}</p>
      <h1>{copy.title}</h1>

      {copy.sections.map(section => (
        <section key={section.id} id={section.id}>
          <h2>{section.heading}</h2>
          {section.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </section>
      ))}

      <div className="policy-revisions">
        {copy.revisions.map(revision => (
          <p key={revision}>{revision}</p>
        ))}
      </div>
    </main>
  )
}

export default PolicyPage
