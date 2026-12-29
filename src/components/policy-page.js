import * as React from "react"
import { Link } from "gatsby"
import { Helmet } from "react-helmet"

import "../styles/policy.css"

// アプリのプライバシーポリシーなど、文書のページの骨格。文面はアプリごとのページから渡す。
// アプリとストアから直接開くページなので、紹介ページと同じく記事一覧・RSS・サイトマップ
// には載せず（gatsby-config）、検索エンジンにも noindex を返す。
// 日本語と英語のページがあるときは、文面に lang（既定は ja）と、もう一方のページへの
// リンク alt を入れる。節の前に置く文は lead に入れる。
const Block = ({ block }) => {
  // 文字列にも link という古い関数があるので、先に文字列かどうかを見る
  if (typeof block === "string") return <p>{block}</p>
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
      <Helmet htmlAttributes={{ lang: copy.lang || "ja" }}>
        <title>{title}</title>
        <meta name="description" content={copy.description} />
        <meta name="robots" content="noindex, nofollow" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={copy.description} />
        <meta property="og:type" content="website" />
      </Helmet>

      {copy.alt && (
        <p className="policy-alt">
          <Link to={copy.alt.to} lang={copy.alt.lang} hrefLang={copy.alt.lang}>
            {copy.alt.label}
          </Link>
        </p>
      )}
      <p className="policy-app">{copy.app}</p>
      <h1>{copy.title}</h1>

      {copy.lead && (
        <div className="policy-lead">
          {copy.lead.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>
      )}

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
