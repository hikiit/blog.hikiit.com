// 記事の正式なアドレス。同じページは hikiit.com でも開けるが、ブログは blog.hikiit.com に
// 置くので、検索エンジンにはこの形だけを伝える（canonical・サイトマップ・RSS）。
// 公開先は / で終わるアドレスへ転送するので、はじめから / を付けておく
const blogUrl = `https://blog.hikiit.com`
const withSlash = path => path.replace(/\/?$/, `/`)
const blogAddress = path => blogUrl + withSlash(path)

// gatsby-config.js からも読むので、import ではなく require できる形で出す
module.exports = { blogUrl, withSlash, blogAddress }
