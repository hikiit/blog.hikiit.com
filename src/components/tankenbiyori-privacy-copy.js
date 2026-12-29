// 探検日和（英語名 Trovetrek）のプライバシーポリシーの文面。日本語と英語は同じ中身にそろえる。
// アプリが読むもの・送るもの・保存する期間が変わったら、ここも直して revisions に改定日を足す。

export const tankenbiyoriPrivacyJa = {
  app: "探検日和",
  title: "プライバシーポリシー",
  description: "アプリ「探検日和」のプライバシーポリシーです。",
  lang: "ja",
  alt: { to: "/tankenbiyori/en/privacy/", lang: "en", label: "English" },
  lead: [
    "このプライバシーポリシーは、アプリ「探検日和」（英語名 Trovetrek。以下「本アプリ」といいます。）における、お客様の情報の取扱いを定めるものです。本アプリに、アカウントの登録と広告はありません。",
  ],
  sections: [
    {
      id: "information",
      heading: "お客様から取得する情報",
      body: [
        "当社は、お客様から以下の情報を取得します。",
        {
          list: [
            "歩数（お客様の許可を得て、iPhone の「ヘルスケア」、Android の「ヘルスコネクト」から読み取ります。歩数はお客様の端末の中だけで使い、当社や外部のサービスへは送りません。）",
            "OSが生成するID、端末の種類、端末識別子等のお客様が利用するOSや端末に関する情報",
            "本アプリの起動時間、操作の履歴、購買履歴等の本アプリの利用履歴",
            "本アプリが止まったときの記録（クラッシュログ）",
            "通信の際の IP アドレスと、そこから推定されるおおまかな位置（国や都市の単位。GPS など、端末の位置情報は取得しません。）",
            "お問い合わせのときにお客様から届く情報（お名前、メールアドレス、お問い合わせの内容、添付されたスクリーンショットなど）",
          ],
        },
      ],
    },
    {
      id: "steps",
      heading: "歩数の扱い",
      body: [
        "歩数は、遠征の進み具合と結果を決め、画面・通知・ウィジェットに表示するためだけに使います。",
        "読み取るのは歩数だけです。ほかの健康に関するデータは読み取りません。ヘルスケアとヘルスコネクトへの書き込みもしません。",
        "読み取った歩数は、遠征の記録として、お客様の端末の中に保存します。当社や外部のサービスへは送らず、広告や分析には使いません。第三者への提供や販売もしません。歩数が端末の外に出るのは、次の場合だけです。",
        {
          list: [
            "「完成のカード」で「歩数をのせる」をオンにして、カードの画像を保存または共有したとき（初めはオフです。）",
            "バックアップのファイルを書き出して、端末の外に保存したとき（ファイルには、遠征の歩数が入ります。）",
            "端末のバックアップ（iPhone の iCloud バックアップ、Android の Google のバックアップ）をお使いのとき（本アプリのデータも入ります。）",
          ],
        },
        "歩数の読み取りの許可は、いつでも取り消せます。iPhone では、「ヘルスケア」アプリの右上のプロフィールから「アプリ」→「探検日和」と進みます。Android では、「ヘルスコネクト」の「アプリの権限」から「探検日和」を選びます。取り消すと、それからあとの歩数は読み取りません。",
        "ヘルスコネクトから受け取った情報は、Google Play のヘルスコネクトの権限に関するポリシー（Limited Use（利用の制限）の要件を含みます。）に従って扱います。",
      ],
    },
    {
      id: "purpose",
      heading: "お客様の情報を利用する目的",
      body: [
        "当社は、お客様から取得した情報を、以下の目的のために利用します。歩数は、1つ目の目的だけに使います。",
        {
          list: [
            "歩数で進む遊びを提供するため",
            "購入の確認と、購入の復元のため",
            "本アプリにおけるお客様の行動履歴を分析し、本アプリの維持改善に役立てるため",
            "本アプリの不具合の原因を調べて直すため",
            "お客様からのお問い合わせに対応するため",
            "以上の他、本アプリの提供、維持、保護及び改善のため",
          ],
        },
      ],
    },
    {
      id: "analytics",
      heading: "利用状況とエラーの送信（Google）",
      body: [
        "当社は、本アプリを遊びやすくし、不具合を直すために、Google LLC（アメリカ合衆国）の Google アナリティクス（Firebase）と Firebase Crashlytics を使い、以下の情報を送っています。",
        {
          list: [
            "本アプリの使われ方（はじめの案内の進み具合、遠征の出発・成功・失敗・引き返しとその行き先、行き先の開放、サポートアイテムの入手と使用、自動再出発のオン・オフ、購入画面の表示と購入したもの、図鑑の完成とカードの保存・共有、置いているウィジェットの種類、歩数と通知の許可の結果、歩数を読み取れなかったこと）",
            "本アプリが止まったときのエラーの内容",
            "端末の種類、OSと本アプリのバージョン、言語、OSや本アプリが作るID、IP アドレスから推定したおおまかな位置",
          ],
        },
        "歩数は送りません。広告のための識別子は取得せず、送った情報を広告に使うこともありません。",
        "本アプリの設定の「利用状況の分析」で「利用状況を送る」をオフにすると、これらの情報は送られなくなります。カナダのストアをお使いのお客様は、初めからオフです。",
        {
          link: "https://firebase.google.com/support/privacy?hl=ja",
          label: "Firebase のプライバシーとセキュリティ",
        },
        {
          link: "https://policies.google.com/privacy?hl=ja",
          label: "Google のプライバシーポリシー",
        },
      ],
    },
    {
      id: "purchases",
      heading: "購入の確認（RevenueCat）",
      body: [
        "本アプリの購入とお支払いは、App Store と Google Play で行われます。当社は、購入を確かめて有料の機能を使えるようにするために、RevenueCat, Inc.（アメリカ合衆国）の RevenueCat を使い、以下の情報を送っています。",
        {
          list: [
            "購入の記録（商品、日時、金額、取引の番号、ストアの国）",
            "OSや本アプリが作るID、端末の種類、OSと本アプリのバージョン、言語、IP アドレス",
          ],
        },
        "購入の状態を確かめるため、購入していないときや、「利用状況を送る」をオフにしているときも送ります。歩数は送りません。",
        "クレジットカードの番号などのお支払いの情報は、当社も RevenueCat も受け取りません。",
        {
          link: "https://www.revenuecat.com/privacy",
          label: "RevenueCat のプライバシーポリシー（英語）",
        },
      ],
    },
    {
      id: "retention",
      heading: "保存する期間と削除",
      body: [
        {
          list: [
            "本アプリのデータ（遠征の記録、お宝、歩数など）は、お客様の端末の中にあり、本アプリを削除すると消えます。端末のバックアップと、書き出したファイルは、それぞれの保存先で削除してください。",
            "Google アナリティクスに送った情報のうち、端末ごとの記録は、最長14か月で自動的に削除されます。",
            "Firebase Crashlytics に送った情報は、90日たつと削除が始まります。",
            "RevenueCat に送った情報は、購入の復元に使うため、本アプリの提供を終えるまで保存します。",
            "お問い合わせの内容は、対応が終わって必要がなくなったときに削除します。",
          ],
        },
        "これより前に削除をご希望の場合は、末尾記載のお問い合わせ先にご連絡ください。購入の記録は、App Store または Google Play の注文番号をもとに探します。Google アナリティクスと Firebase Crashlytics に送った情報は、お名前などと結び付けていないため、お客様の分を特定できず、個別に削除できない場合があります。",
      ],
    },
    {
      id: "security",
      heading: "安全管理のために講じた措置",
      body: [
        "本アプリから外部のサービスへの通信は、暗号化しています。送り先の会社は、当社との契約にもとづき、このプライバシーポリシーと同等以上の水準で、お客様の情報を保護します。",
        "当社が、お客様から取得した情報に関して安全管理のために講じた措置につきましては、末尾記載のお問い合わせ先にご連絡をいただきましたら、法令の定めに従い個別にご回答させていただきます。",
      ],
    },
    {
      id: "third-party",
      heading: "第三者提供",
      body: [
        "当社は、お客様から取得する情報のうち、個人データ（個人情報保護法第１６条第３項）に該当するものについては、あらかじめお客様の同意を得ずに、第三者（日本国外にある者を含みます。）に提供しません。",
        "但し、次の場合は除きます。",
        {
          list: [
            "個人データの取扱いを外部に委託する場合",
            "当社や当社サービスが買収された場合",
            "事業パートナーと共同利用する場合（具体的な共同利用がある場合は、その内容を別途公表します。）",
            "その他、法律によって合法的に第三者提供が許されている場合",
          ],
        },
      ],
    },
    {
      id: "website",
      heading: "アクセス解析ツール",
      body: [
        "当社のウェブサイト（このページを含みます。）では、お客様のアクセス解析のために、「Googleアナリティクス」を利用しています。Googleアナリティクスは、トラフィックデータの収集のためにCookieを使用しています。トラフィックデータは匿名で収集されており、個人を特定するものではありません。Cookieを無効にすれば、これらの情報の収集を拒否することができます。詳しくはお使いのブラウザの設定をご確認ください。Googleアナリティクスについて、詳しくは以下からご確認ください。",
        {
          link: "https://marketingplatform.google.com/about/analytics/terms/jp/",
        },
      ],
    },
    {
      id: "changes",
      heading: "プライバシーポリシーの変更",
      body: [
        "当社は、必要に応じて、このプライバシーポリシーの内容を変更します。この場合、変更後のプライバシーポリシーの施行時期と内容を適切な方法により周知または通知します。",
      ],
    },
    {
      id: "contact",
      heading: "お問い合わせ",
      body: [
        "お客様の情報の開示、情報の訂正、利用停止、削除をご希望の場合は、以下のメールアドレスにご連絡ください。",
        "e-mail",
        { link: "mailto:support@hikiit.com", label: "support@hikiit.com" },
        "この場合、必ず、運転免許証のご提示等当社が指定する方法により、ご本人からのご請求であることの確認をさせていただきます。なお、情報の開示請求については、開示の有無に関わらず、ご申請時に一件あたり1,000円の事務手数料を申し受けます。",
      ],
    },
    {
      id: "operator",
      heading: "事業者の氏名",
      body: ["hikiit"],
    },
  ],
  revisions: ["2026年10月26日 制定", "2026年12月30日 改定"],
}

export const tankenbiyoriPrivacyEn = {
  app: "Trovetrek",
  title: "Privacy Policy",
  description: "Privacy Policy for the app Trovetrek.",
  lang: "en",
  alt: { to: "/tankenbiyori/privacy/", lang: "ja", label: "日本語" },
  lead: [
    "This Privacy Policy sets forth how hikiit (the “Company”) handles information of the users (the “User(s)”) of the app “Trovetrek” (“探検日和” in Japanese; the “App”). The App has no account registration and no advertisements.",
  ],
  sections: [
    {
      id: "information",
      heading: "User Information to be Acquired",
      body: [
        "The Company acquires the following information from the User (the “User Information”):",
        {
          list: [
            "Step counts (read from the Health app on iPhone or Health Connect on Android with the User’s permission; step counts are used only on the User’s device and are never sent to the Company or any outside service)",
            "Information regarding the OS and the terminal used by the User, such as IDs generated by the OS, the type of the terminal, and the terminal identifier",
            "Usage history of the App, such as startup time, actions taken in the App, and purchase history",
            "Crash logs (records of when the App stops unexpectedly)",
            "IP addresses used for communication and the approximate location estimated from them (at the country or city level; device location such as GPS is not collected)",
            "Information the User sends when making an inquiry (such as the User’s name, e-mail address, the content of the inquiry, and any attached screenshots)",
          ],
        },
      ],
    },
    {
      id: "steps",
      heading: "Step Counts",
      body: [
        "Step counts are used only to determine the progress and results of expeditions, and to show them on the screen, in notifications and on widgets.",
        "The App reads step counts only. It does not read any other health data, and it does not write anything to the Health app or Health Connect.",
        "The step counts the App reads are stored on the User’s device as part of the record of expeditions. They are not sent to the Company or any outside service, are not used for advertising or analytics, and are not provided or sold to any third party. Step counts leave the device only in the following cases:",
        {
          list: [
            "when the User turns on “Show steps” for a completion card and saves or shares the card image (it is off by default)",
            "when the User saves a backup file outside the device (the file includes the step counts of expeditions)",
            "when the User uses device backup (iCloud Backup on iPhone or Google backup on Android), which includes the App’s data",
          ],
        },
        "The User may withdraw permission to read step counts at any time. On iPhone, open the Health app, tap your profile in the top-right corner, then Apps > Trovetrek. On Android, open Health Connect, then App permissions > Trovetrek. The App does not read step counts after the permission is withdrawn.",
        "The use of information received from Health Connect will adhere to the Health Connect Permissions policy, including the Limited Use requirements.",
      ],
    },
    {
      id: "purpose",
      heading: "Purpose of Use of User Information",
      body: [
        "The Company uses User Information for the following purposes. Step counts are used only for the first purpose.",
        {
          list: [
            "to provide gameplay that progresses with the User’s steps",
            "to verify and restore purchases",
            "to analyze the User’s activity history in the App to maintain and improve the App",
            "to investigate and fix problems in the App",
            "to respond to the User’s inquiries",
            "any other act to provide, maintain, protect and improve the App",
          ],
        },
      ],
    },
    {
      id: "analytics",
      heading: "Usage and Crash Information (Google)",
      body: [
        "To improve the App and fix problems, the Company uses Google Analytics for Firebase and Firebase Crashlytics, provided by Google LLC (United States), and sends the following information:",
        {
          list: [
            "how the App is used (progress through the introduction; departures, successes, failures and cancellations of expeditions and their destinations; destinations unlocked; support items obtained and used; turning auto-restart on or off; views of the purchase screen and items purchased; completing a page of the collection, and saving or sharing a completion card; the types of widgets in use; whether permission for step counts and notifications was given; and cases where step counts could not be read)",
            "error details when the App stops unexpectedly",
            "the type of the terminal, the versions of the OS and the App, the language, IDs generated by the OS or the App, and the approximate location estimated from the IP address",
          ],
        },
        "Step counts are not sent. The App does not collect advertising identifiers, and the information sent is not used for advertising.",
        "This information is no longer sent once the User turns off “Share usage” under “Usage analytics” in the App’s settings. For Users of the Canadian store, it is off by default.",
        {
          link: "https://firebase.google.com/support/privacy",
          label: "Privacy and Security in Firebase",
        },
        {
          link: "https://policies.google.com/privacy?hl=en",
          label: "Google Privacy Policy",
        },
      ],
    },
    {
      id: "purchases",
      heading: "Purchase Verification (RevenueCat)",
      body: [
        "Purchases in the App and their payment are processed by the App Store and Google Play. To verify purchases and make paid features available, the Company uses RevenueCat, provided by RevenueCat, Inc. (United States), and sends the following information:",
        {
          list: [
            "purchase records (product, date and time, price, transaction number, and store country)",
            "IDs generated by the OS or the App, the type of the terminal, the versions of the OS and the App, the language, and the IP address",
          ],
        },
        "To check the status of purchases, this information is sent even if the User has not purchased anything or has turned off “Share usage”. Step counts are not sent.",
        "Neither the Company nor RevenueCat receives payment details such as credit card numbers.",
        {
          link: "https://www.revenuecat.com/privacy",
          label: "RevenueCat Privacy Policy",
        },
      ],
    },
    {
      id: "retention",
      heading: "Retention and Deletion",
      body: [
        {
          list: [
            "The App’s data (records of expeditions, treasures, step counts and so on) is on the User’s device and is removed when the App is deleted. Please delete device backups and exported files from where they are stored.",
            "Of the information sent to Google Analytics, records for each device are automatically deleted after up to 14 months.",
            "Information sent to Firebase Crashlytics is kept for 90 days, after which its deletion begins.",
            "Information sent to RevenueCat is used to restore purchases, and is kept until the Company stops providing the App.",
            "Inquiries are deleted once they have been handled and are no longer needed.",
          ],
        },
        "If you wish to have your information deleted earlier, please contact us at the address in “Contact Information” below. Purchase records are located by the App Store or Google Play order number. Information sent to Google Analytics and Firebase Crashlytics is not linked to the User’s name or the like, so we may be unable to identify and individually delete a particular User’s information.",
      ],
    },
    {
      id: "security",
      heading: "Security Measures",
      body: [
        "Communication from the App to outside services is encrypted. Under their contracts with the Company, the companies that receive the information protect it at a level equal to or higher than that of this Privacy Policy.",
        "If you would like to know the measures the Company has taken to manage User Information securely, please contact us at the address in “Contact Information” below. We will respond individually in accordance with laws and regulations.",
      ],
    },
    {
      id: "third-party",
      heading: "Third Party Provision",
      body: [
        "The Company will not provide any information collected from the Users that constitutes personal data (Article 16, Paragraph (3) of the Act on the Protection of Personal Information) to any third party (including anyone outside Japan) without obtaining the Users’ consent in advance.",
        "However, this shall not apply in the following cases:",
        {
          list: [
            "if the Company outsources the handling of personal data",
            "if the Company or its services are acquired",
            "if the Company jointly uses personal data with its business partner (if there is a specific joint use, the details will be announced separately)",
            "any other cases in which provision of personal data to a third party is permitted by law",
          ],
        },
      ],
    },
    {
      id: "website",
      heading: "Access Analysis Tools",
      body: [
        "The Company uses “Google Analytics” on its website (including this page) to analyze the User’s access. Google Analytics uses cookies to collect traffic data. Traffic data is collected anonymously and is not personally identifiable. By disabling cookies, the User can refuse collection of this information. Please check your browser settings for details. To learn more about Google Analytics, visit:",
        {
          link: "https://marketingplatform.google.com/about/analytics/terms/us/",
        },
      ],
    },
    {
      id: "changes",
      heading: "Amendment to Privacy Policy",
      body: [
        "The Company will amend this Privacy Policy as necessary. In such case, the Company will announce or notify, in an appropriate manner, the timing when the amended Privacy Policy will be enforced and the contents thereof.",
      ],
    },
    {
      id: "contact",
      heading: "Contact Information",
      body: [
        "If you wish to disclose, correct, suspend use of or delete your information, please contact us at the following email address.",
        { link: "mailto:support@hikiit.com", label: "support@hikiit.com" },
        "In such a case, we will confirm that such request was made by the person himself/herself, by asking such person to present his/her driver’s license or by other means designated by the Company. Requests for disclosure of information, whether such information will be disclosed or not, are subject to a processing fee of 1,000 yen per case at the time of application.",
      ],
    },
    {
      id: "operator",
      heading: "Company Name",
      body: ["hikiit"],
    },
  ],
  revisions: [
    "Established: October 26, 2026",
    "Last revised: December 30, 2026",
  ],
}
