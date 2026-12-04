import * as en from "./portfolio";
import type { CaseStudy, Chapter, PerfGroup, SystemNode } from "./types";

/**
 * Bản tiếng Việt. Số liệu, stack và đường dẫn dùng chung với bản tiếng Anh
 * (portfolio.ts); ở đây chỉ thay phần chữ. Cập nhật cả hai cùng lúc.
 */
export const profile: typeof en.profile = {
  ...en.profile,
  name: "Nguyễn Song Tài",
  availability: "Sẵn sàng cho cơ hội mới",
  location: "TP. Hồ Chí Minh, Việt Nam",
};

const [c1, c2, c3, c4, c5] = en.chapters;

export const chapters: Chapter[] = [
  {
    ...c1,
    title: "Nền móng",
    period: "11/2020 — 03/2022",
    context: "Digital agency phục vụ khách hàng doanh nghiệp, trong đó có Nissan và Philippine Airlines",
    lead: "Chương đầu tiên trong sự nghiệp của tôi là ở một digital agency, xây dựng giao diện cho các thương hiệu lớn. Deadline cố định và quy trình review nghiêm ngặt khiến chất lượng trở thành một phần của công việc, không phải bước làm sau.",
    points: [
      "Xây dựng giao diện React responsive cho cổng thương mại điện tử và trình cấu hình xe của Nissan",
      "Xây dựng giao diện cho luồng đặt vé của Philippine Airlines",
      "Đảm bảo mọi giao diện đạt chuẩn WCAG và hiển thị tốt trên mọi thiết bị",
      "Bàn giao dự án đúng deadline của agency, qua review nghiêm ngặt về QA, bảo mật và nhận diện thương hiệu",
    ],
  },
  {
    ...c2,
    title: "Xây dựng ở quy mô lớn",
    period: "04/2022 — 03/2024",
    context: "Sàn thương mại điện tử mua bán xe máy tại Việt Nam",
    lead: "Ở OKXE, giao diện chính là việc kinh doanh: một sàn nơi mọi người đăng bán, tìm kiếm và mua xe máy. Trên các trang tin đăng nhiều truy cập, tốc độ tải quyết định cách người dùng duyệt tin.",
    points: [
      "Phát triển tính năng đăng tin, tìm kiếm và bộ lọc, thanh toán và dashboard người bán trong team Agile/Scrum",
      "Tối ưu các trang tin đăng nhiều truy cập bằng lazy loading, tối ưu ảnh và code splitting",
      "Tách logic dùng chung thành thư viện module tái sử dụng và tinh gọn CI/CD",
    ],
    scale: "Hơn 1,5 triệu người dùng · hơn 2 triệu tin đăng",
    figures: [
      { ...c2.figures![0], label: "tải trang tin đăng nhanh hơn" },
      { ...c2.figures![1], label: "chu kỳ release ngắn hơn" },
    ],
  },
  {
    ...c3,
    title: "Độ phức tạp & kiến trúc",
    period: "03/2024 — 03/2025",
    context: "CRM đa tenant cho các salon làm đẹp tại Hàn Quốc",
    lead: "Một CRM mà nhân viên salon dùng cả ngày. Dữ liệu của từng salon phải tách biệt, và một thư viện component phải phục vụ nhiều theme của các tenant mà không làm hỏng theme nào.",
    points: [
      "Xây dựng bảng dữ liệu, lịch đặt hẹn và form đặt lịch từ bản Figma của team sản phẩm Hàn Quốc",
      "Triển khai phân quyền theo vai trò, tách biệt hoàn toàn dữ liệu giữa các tenant",
      "Duy trì thư viện component dùng chung cho nhiều theme của các tenant",
    ],
    scale: "Hơn 10.000 salon tại Hàn Quốc",
    figures: [{ ...c3.figures![0], label: "lỗi UI ít hơn" }],
  },
  {
    ...c4,
    title: "Vượt ra ngoài full-stack",
    period: "04/2025 — nay",
    context: "Sàn bất động sản PropTech tại Việt Nam: web cho người dùng, nền tảng video, quản trị/CRM, ứng dụng mobile và dịch vụ AI",
    lead: "MOSO là nơi công việc của tôi không còn dừng ở trình duyệt. Bên cạnh web cho người dùng, tôi xây dựng nền tảng video từ đầu, làm công cụ quản trị, backend và background job, dựng pipeline triển khai và đóng góp cho dịch vụ trợ lý AI.",
    scale: "Hơn 57.000 tin đăng đã xuất bản · hơn 170.000 tài khoản đăng ký",
  },
  {
    ...c5,
    title: "Chân trời tiếp theo",
    period: "Những gì phía trước",
    lead: "Đây là định hướng, không phải thành tích. Một phần nối tiếp những gì tôi đang làm ở MOSO; phần còn lại là nơi tôi chủ động hướng tới.",
  },
];

const eco = en.moso.ecosystem;
const node = (id: string) => eco.nodes.find((n) => n.id === id)!;
const perf = en.moso.performance;

export const moso: typeof en.moso = {
  ecosystem: {
    ...eco,
    label: "Hệ sinh thái",
    title: "Một nền tảng, nhiều sản phẩm.",
    intro: "Chọn một phần của hệ thống để xem tôi đã làm gì ở đó, và vai trò của tôi lớn đến đâu.",
    note: "Sơ đồ rút gọn dựa trên CV, không phải sơ đồ kiến trúc nội bộ.",
    tiers: { product: "Sản phẩm", service: "Dịch vụ", platform: "Nền tảng & triển khai" },
    levels: { lead: "Vai trò chính", core: "Trực tiếp làm", contrib: "Đóng góp" },
    nodes: [
      {
        ...node("web"),
        kind: "Web cho người dùng",
        role: "Người đóng góp nhiều nhất · ~50% commit",
        points: [
          "Xác thực: OTP qua số điện thoại, JWT middleware, làm mới token và Google One Tap",
          "Luồng đăng tin bán và cho thuê",
          "Tìm kiếm với gom cụm marker trên bản đồ",
          "Trang chi tiết tin đăng, trang dự án, hồ sơ môi giới",
          "Tham gia thiết kế lại giao diện trang ra mắt tháng 10/2026",
          "Technical SEO: JSON-LD, sitemap động và chia nhỏ, URL slug với redirect vĩnh viễn, trả đúng mã 404 với streaming SSR, IndexNow, llms.txt",
          "Kiểm tra SEO và Core Web Vitals hằng tuần bằng GitHub Actions",
        ],
      },
      {
        ...node("video"),
        kind: "Nền tảng video",
        role: "Lập trình viên chính · xây dựng từ đầu",
        points: [
          "Feed video với bộ lọc phía server",
          "Trang xem video HLS",
          "Feed Shorts dạng dọc",
          "Bình luận, và kênh có thể theo dõi",
          "Creator studio với upload trực tiếp lên storage",
        ],
      },
      {
        ...node("admin"),
        name: "Quản trị & CRM",
        kind: "Công cụ nội bộ",
        role: "Người đóng góp nhiều nhất · ~37% commit",
        points: [
          "Kiểm duyệt tin đăng",
          "Quy trình công việc cho telesales",
          "Dashboard phân tích",
          "Màn hình nhân sự và phân quyền",
          "Chuyển các trang danh sách sang một mẫu bảng dùng chung, nhờ đó sửa được dark mode trên 77 trang",
        ],
      },
      {
        ...node("mobile"),
        name: "Ứng dụng mobile",
        role: "Đóng góp",
        points: ["Luồng đăng tin dùng chung giữa ứng dụng và Zalo Mini App", "Phát hành cập nhật qua OTA"],
      },
      {
        ...node("backend"),
        kind: "Dịch vụ Node.js",
        role: "Trực tiếp làm: tính năng và sửa lỗi",
        points: [
          "Backend cho nền tảng video",
          "Chu kỳ tính phí tin đăng",
          "Kiểm tra trùng địa chỉ phía server",
          "Sửa lỗi lộ dữ liệu qua API đọc ẩn danh",
          "Cảnh báo lỗi qua Slack",
        ],
      },
      {
        ...node("ai"),
        name: "Trợ lý AI",
        kind: "Dịch vụ LangGraph",
        role: "Đóng góp",
        points: [
          "Helm CI/CD có rollback",
          "Chuyển đổi giữa OpenAI và Anthropic làm nhà cung cấp model",
          "Giới hạn ở cấp công cụ cho những gì trợ lý được phép làm",
          "Test case xây dựng từ phản hồi người dùng",
          "Các tính năng AI trước đó ở MOSO: chat tìm nhà dạng streaming, tìm kiếm RAG có trích nguồn, và một MCP server",
        ],
      },
      {
        ...node("jobs"),
        name: "Job xử lý ảnh",
        kind: "Xử lý nền",
        role: "Trực tiếp làm",
        points: ["Background job tạo sẵn ảnh AVIF và WebP, để trang không phải chờ xử lý ảnh"],
      },
      {
        ...node("delivery"),
        name: "CI & triển khai",
        kind: "Pipeline triển khai",
        role: "Dựng cho các dự án mới",
        points: [
          "CI cho mọi pull request: lint, typecheck và build",
          "Triển khai bằng Docker và Google Cloud Build cho các dự án mới",
        ],
      },
    ] satisfies SystemNode[] as SystemNode[],
  },

  performance: {
    ...perf,
    label: "Hiệu năng",
    title: "Từng giây đều có ý nghĩa.",
    intro: "Trên điện thoại, tốc độ là điều người dùng cảm nhận đầu tiên. Đây là số đo trước và sau từ công việc của tôi ở MOSO, kèm nơi đo.",
    groups: [
      {
        ...perf.groups[0],
        goodLabel: "tốt ≤ 2.5s",
        rows: perf.groups[0].rows.map((r) => ({
          ...r,
          page: ({ Home: "Trang chủ", Watch: "Trang xem", Shorts: "Shorts", "Listing detail": "Chi tiết tin đăng" } as Record<string, string>)[r.page],
          source: r.source === "Lab" ? "Đo lab" : "Production · Lighthouse mobile",
        })),
      },
      {
        ...perf.groups[1],
        goodLabel: "tốt ≤ 0.1",
        rows: perf.groups[1].rows.map((r) => ({ ...r, page: "Trang dự án", source: "Đo lab" })),
      },
      {
        ...perf.groups[2],
        metric: "JavaScript ban đầu",
        rows: perf.groups[2].rows.map((r) => ({ ...r, page: "Toàn site, gzip", source: "Đo lab" })),
      },
    ] satisfies PerfGroup[] as PerfGroup[],
    leversLabel: "Đòn bẩy chính",
    levers: [
      "Ưu tiên tải ảnh LCP",
      "Ảnh AVIF",
      "Font tự host, đã subset",
      "Payload RSC nhỏ hơn",
      "Lazy loading",
      "Không tải video trước khi người dùng bấm",
    ],
  },

  live: {
    ...en.moso.live,
    label: "Kiểm chứng trực tiếp",
    title: "Đừng chỉ tin lời tôi.",
    intro:
      "Các con số ở trên được đo trong lúc tôi làm việc. Bảng này thì khác: mỗi tuần một GitHub Action đo lại các trang đang chạy thật bằng Lighthouse và commit kết quả, dù tốt hơn hay tệ hơn.",
    pages: {
      "video-home": "Trang chủ",
      "video-watch": "Trang xem",
      "video-shorts": "Shorts",
      "web-home": "Trang chủ",
      "web-search": "Kết quả tìm kiếm",
    },
    score: "Điểm",
    trend: "LCP qua các lần đo gần đây",
    rating: { good: "Tốt", mid: "Cần cải thiện", poor: "Kém" },
    measured: "Lần đo gần nhất",
    method: "mobile · trung vị của {runs} lần chạy",
    environments: { "github-actions": "máy chạy GitHub Actions", local: "máy của tôi" },
    caveat:
      "Số đo lab dao động giữa các lần chạy và giữa các máy, nên sẽ không khớp tuyệt đối với số trước và sau ở trên. Các site này cũng là sản phẩm của cả team và vẫn thay đổi sau phần việc của tôi.",
    verify: "Tự kiểm tra",
    verifyHint: "mở PageSpeed Insights",
    history: "Toàn bộ các lần đo",
  },

  standard: {
    ...en.moso.standard,
    label: "Kiến trúc",
    title: "Một chuẩn frontend, chín repository production.",
    body: "Tôi xây dựng chuẩn kiến trúc frontend (cấu trúc thư mục, quy ước API và i18n, chiến lược test) và hướng dẫn đồng đội áp dụng qua code review.",
    reposLabel: "repository production đã áp dụng",
    figureLabel: "thời gian onboarding developer mới giảm",
  },
};

export const frontier: typeof en.frontier = {
  ...en.frontier,
  practiceLabel: "Đã làm trong thực tế",
  practiceNote: "Những việc tôi đang làm hằng ngày, như đã kể ở trên",
  practice: [
    { area: "Phát triển sản phẩm full-stack", evidence: "Next.js và React ở phía trước; Node.js, MongoDB và Elasticsearch phía sau" },
    { area: "Triển khai trên cloud", evidence: "Docker, Google Cloud Build và Cloud Run Jobs; CI cho mọi pull request" },
    { area: "Dịch vụ AI", evidence: "Đóng góp cho dịch vụ trợ lý LangGraph viết bằng Python và FastAPI" },
    { area: "Hiệu năng & SEO", evidence: "Core Web Vitals đo bằng Lighthouse và kiểm tra hằng tuần trong CI" },
  ],
  directionLabel: "Đang hướng tới",
  directionNote: "Những hướng tôi đang phát triển, không phải kinh nghiệm tôi khẳng định",
  directions: [
    { title: "AI Engineering", note: "Xây dựng tính năng AI như mọi phần khác của sản phẩm: có giới hạn, có test, có phương án dự phòng" },
    { title: "LLM & RAG", note: "Truy xuất có dẫn nguồn, để mọi câu trả lời đều kiểm chứng được" },
    { title: "Agentic AI", note: "Agent dùng công cụ an toàn, trong giới hạn rõ ràng" },
    { title: "Kiến trúc hệ thống", note: "Cách sản phẩm, dịch vụ và dữ liệu ăn khớp với nhau, vượt ra ngoài một codebase" },
    { title: "Hạ tầng cloud", note: "Xa hơn việc triển khai: mở rộng, quan sát hệ thống và chi phí" },
    { title: "Sản phẩm số có khả năng mở rộng", note: "Sản phẩm vẫn nhanh và dễ bảo trì khi lớn lên" },
  ],
  toolkitLabel: "Công cụ",
  toolkitNote: "Những gì tôi đang dùng. Không có thanh phần trăm.",
  toolkit: en.frontier.toolkit.map((g) => ({
    ...g,
    group:
      ({ "UI & styling": "UI & giao diện", "State & data": "State & dữ liệu", Also: "Khác" } as Record<string, string>)[g.group] ?? g.group,
    items: g.items.map((i) => (i === "Image & font optimization" ? "Tối ưu ảnh & font" : i === "Helm (basic)" ? "Helm (cơ bản)" : i)),
  })),
};

export const contact: typeof en.contact = {
  title: "Cùng xây dựng điều gì đó",
  cta: "Bạn có một ý tưởng thú vị? Hãy cùng nhau hiện thực hoá nó.",
  write: "Gửi email cho tôi",
};

const study = (id: string) => en.caseStudies.find((s) => s.id === id)!;
const mosoStudy = study("moso");
const salon = study("salon");
const okxe = study("okxe");

export const caseStudies: CaseStudy[] = [
  {
    ...mosoStudy,
    kicker: "Nền tảng PropTech · Việt Nam",
    period: "04/2025 — nay",
    summary:
      "Một sàn bất động sản gồm web cho người dùng, nền tảng video, công cụ quản trị/CRM, ứng dụng mobile và dịch vụ AI. Tôi là người đóng góp nhiều nhất cho moso.vn, xây dựng video.moso.vn từ đầu, và làm việc xuyên suốt backend lẫn pipeline triển khai.",
    challenge:
      "Một sàn nhiều nội dung phải tải nhanh trên điện thoại, mọi trang tin đăng và dự án phải được index, và code phải dễ bảo trì trong khi sản phẩm liên tục mở rộng: video, công cụ quản trị, ứng dụng mobile và dịch vụ AI.",
    decisions: [
      {
        title: "Xem tốc độ là bài toán thứ tự tải",
        body: "Ảnh LCP được ưu tiên và dùng AVIF, font tự host và đã subset, payload RSC nhỏ hơn, phần UI không quan trọng được lazy load, và không tải video nào trước khi người dùng yêu cầu.",
      },
      {
        title: "Mặc định mọi trang đều được index",
        body: "JSON-LD, sitemap động và chia nhỏ, URL slug với redirect vĩnh viễn, trả đúng mã 404 với streaming SSR, IndexNow và llms.txt, cùng kiểm tra SEO và Core Web Vitals hằng tuần trong GitHub Actions.",
      },
      {
        title: "Một mẫu bảng cho toàn bộ trang quản trị",
        body: "Đưa các trang danh sách về một mẫu bảng dùng chung nên một lần sửa có hiệu lực ở mọi nơi: dark mode được sửa trên 77 trang.",
      },
      {
        title: "Làm việc nặng trước khi có request",
        body: "Background job trên Cloud Run Jobs tạo sẵn ảnh AVIF và WebP, để trang không phải chờ xử lý ảnh.",
      },
    ],
    owned: [
      "moso.vn: xác thực, luồng đăng tin, tìm kiếm trên bản đồ, trang chi tiết tin đăng và dự án, hồ sơ môi giới",
      "video.moso.vn từ đầu: feed, trang xem HLS, Shorts, bình luận, kênh, creator studio",
      "Hiệu năng và technical SEO trên cả hai site",
      "Các màn hình quản trị/CRM và mẫu bảng dùng chung",
      "Tính năng và sửa lỗi backend; job xử lý ảnh trên Cloud Run Jobs",
      "CI và triển khai Docker + Google Cloud Build cho các dự án mới",
    ],
    teamContext: [
      "Web moso.vn: người đóng góp nhiều nhất (~50% commit). Quản trị/CRM: người đóng góp nhiều nhất (~37% commit).",
      "Dịch vụ trợ lý AI và ứng dụng mobile: đóng góp.",
      "Quy mô nền tảng (hơn 57.000 tin đăng đã xuất bản, hơn 170.000 tài khoản) là kết quả của cả công ty.",
    ],
    metrics: [
      { ...mosoStudy.metrics[0], label: "LCP trang chi tiết tin đăng", context: "moso.vn, đo lab." },
      { ...mosoStudy.metrics[1], label: "LCP trang Shorts", context: "video.moso.vn, production, Lighthouse mobile." },
      { ...mosoStudy.metrics[2], label: "tin đăng đã xuất bản · hơn 170.000 tài khoản", context: "Quy mô nền tảng. Kết quả của cả công ty." },
    ],
    details: [
      {
        title: "Đòn bẩy hiệu năng",
        items: [
          "Ưu tiên ảnh LCP và dùng AVIF",
          "Font tự host, đã subset",
          "Payload React Server Component nhỏ hơn",
          "Lazy load phần UI không quan trọng",
          "Không tải video trước khi người dùng bấm",
        ],
      },
      {
        title: "Technical SEO",
        items: [
          "JSON-LD trên trang tin đăng và dự án",
          "Sitemap động và chia nhỏ",
          "URL slug với redirect vĩnh viễn",
          "Trả đúng mã 404 với streaming SSR",
          "IndexNow và llms.txt",
        ],
      },
    ],
  },
  {
    ...salon,
    kicker: "B2B SaaS · Hàn Quốc",
    period: "03/2024 — 03/2025",
    summary:
      "CRM đa tenant được nhân viên của hơn 10.000 salon tại Hàn Quốc dùng hằng ngày. Tôi xây dựng bảng dữ liệu, lịch đặt hẹn và form đặt lịch từ bản Figma của team sản phẩm Hàn Quốc.",
    challenge:
      "Nhân viên salon làm việc cả ngày trên những màn hình dày đặc thông tin. Dữ liệu của từng tenant phải được tách biệt, và một thư viện component phải phục vụ nhiều theme mà không phát sinh lỗi.",
    decisions: [
      {
        title: "Giao diện cho vận hành hằng ngày",
        body: "Bảng dữ liệu, lịch đặt hẹn và form đặt lịch được thiết kế để nhanh và rõ ràng trong một ngày salon đông khách, bám sát bản Figma của team sản phẩm.",
      },
      {
        title: "Phân quyền với sự tách biệt thật sự",
        body: "Phân quyền theo vai trò, tách biệt hoàn toàn dữ liệu giữa các tenant, để mỗi salon chỉ thấy và thao tác trên dữ liệu của mình.",
      },
      {
        title: "Một thư viện component, nhiều theme",
        body: "Tôi duy trì thư viện component dùng chung cho nhiều theme của các tenant, giúp lỗi UI giảm ~20%.",
      },
    ],
    owned: [
      "Bảng dữ liệu, lịch đặt hẹn và form đặt lịch",
      "Phân quyền theo vai trò với dữ liệu tách biệt theo tenant",
      "Duy trì thư viện component dùng chung, đa theme",
    ],
    teamContext: ["Đặc tả đến từ team sản phẩm Hàn Quốc; con số hơn 10.000 salon là quy mô của sản phẩm."],
    metrics: [
      { ...salon.metrics[0], label: "lỗi UI ít hơn", context: "Nhờ thư viện component dùng chung cho các theme của tenant." },
      { ...salon.metrics[1], label: "salon tại Hàn Quốc", context: "Quy mô sản phẩm. Các màn hình tôi xây dựng được nhân viên salon dùng hằng ngày." },
    ],
    details: [
      {
        title: "Điều làm nó khó",
        items: [
          "Bảng và lịch mật độ cao nhưng vẫn phải dễ đọc và nhanh",
          "Tách biệt theo tenant ở cả UI lẫn tầng dữ liệu",
          "Nhiều biến thể theme dùng chung một bộ component mà không lỗi giao diện",
        ],
      },
    ],
  },
  {
    ...okxe,
    kicker: "Sàn mua bán xe máy · Việt Nam",
    period: "04/2022 — 03/2024",
    summary:
      "Sàn mua bán với hơn 1,5 triệu người dùng và hơn 2 triệu tin đăng. Trong team Agile/Scrum, tôi phát triển tính năng đăng tin, tìm kiếm và bộ lọc, thanh toán và dashboard người bán.",
    challenge:
      "Trên các trang tin đăng có lượng truy cập cao, tốc độ tải quyết định cách người dùng duyệt tin. Quy trình release cũng phải theo kịp một team làm việc nhanh.",
    decisions: [
      {
        title: "Trang tin đăng nhanh hơn",
        body: "Lazy loading, tối ưu ảnh và code splitting trên các trang tin đăng nhiều truy cập giúp thời gian tải trang giảm ~30%.",
      },
      {
        title: "Module dùng chung, release ngắn hơn",
        body: "Tôi tách logic dùng chung thành thư viện module tái sử dụng và tinh gọn CI/CD, giúp chu kỳ release ngắn hơn ~30%.",
      },
    ],
    owned: [
      "Đăng tin, tìm kiếm và bộ lọc, thanh toán và dashboard người bán",
      "Tối ưu hiệu năng trên các trang tin đăng nhiều truy cập",
      "Thư viện module tái sử dụng và tinh gọn CI/CD",
    ],
    teamContext: ["Làm việc trong team Agile/Scrum; hơn 1,5 triệu người dùng và 2 triệu tin đăng là quy mô của sàn."],
    metrics: [
      { ...okxe.metrics[0], label: "tải trang nhanh hơn", context: "Lazy loading, tối ưu ảnh và code splitting trên trang tin đăng." },
      { ...okxe.metrics[1], label: "chu kỳ release ngắn hơn", context: "Nhờ thư viện module tái sử dụng và CI/CD tinh gọn." },
      { ...okxe.metrics[2], label: "người dùng · hơn 2 triệu tin đăng", context: "Quy mô của sàn. Kết quả của cả team." },
    ],
    details: [
      {
        title: "Bộ công cụ tối ưu",
        items: [
          "Lazy load ảnh/video tin đăng nằm dưới màn hình đầu",
          "Tối ưu ảnh cho thư viện ảnh tin đăng",
          "Code splitting để mỗi route chỉ tải những gì nó hiển thị",
        ],
      },
    ],
  },
];

export const brief: typeof en.brief = {
  ...en.brief,
  kicker: "Tóm tắt một trang",
  title: "Full-stack developer, thiên về frontend",
  printNote: "Bản tương tác",
  summary:
    "Hơn 5 năm xây dựng nền tảng web trong PropTech, B2B SaaS và thương mại điện tử. Stack chính: React, Next.js, TypeScript, Tailwind CSS và Mantine. Ở MOSO tôi còn làm backend Node.js và MongoDB, background job, một service AI bằng Python và ứng dụng React Native, với trọng tâm là hiệu năng web trên di động và technical SEO.",
  highlightsLabel: "Ba con số",
  highlights: [
    { ...en.brief.highlights[0], label: "LCP trang Shorts của video.moso.vn" },
    { ...en.brief.highlights[1], label: "số commit trên moso.vn", note: "Người đóng góp nhiều nhất" },
    { ...en.brief.highlights[2], label: "tải trang tin đăng ở OKXE nhanh hơn", note: "Hơn 1,5 triệu người dùng · hơn 2 triệu tin đăng" },
  ],
  experienceLabel: "Kinh nghiệm",
  mosoPoints: [
    "Người đóng góp nhiều nhất cho moso.vn (~50% số commit): xác thực, luồng đăng tin bán và cho thuê, tìm kiếm trên bản đồ, trang chi tiết tin đăng và trang dự án",
    "Xây dựng video.moso.vn từ đầu với vai trò developer chính: feed, trang xem HLS, Shorts, bình luận, kênh và creator studio",
    "Giảm LCP production của video.moso.vn từ 4.2s xuống 1.8s (Shorts) và từ 5.7s xuống 3.4s (trang chủ); LCP đo lab của trang chi tiết tin đăng moso.vn từ 6.4s xuống 2.0s",
    "Người đóng góp hàng đầu cho admin/CRM (~37% số commit); tính năng backend trên Node.js, MongoDB và Elasticsearch; job xử lý ảnh trên Cloud Run Jobs",
    "Đóng góp cho service trợ lý AI dùng LangGraph (Python, FastAPI) và ứng dụng React Native; thiết lập CI và triển khai Docker + Google Cloud Build cho dự án mới",
  ],
  skillsLabel: "Kỹ năng",
  educationLabel: "Học vấn",
  education: { ...en.brief.education, title: "Cao đẳng Công nghệ thông tin", school: "Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM" },
  languagesLabel: "Ngôn ngữ",
  languages: ["Tiếng Việt: bản ngữ", "Tiếng Anh: đọc và viết kỹ thuật tốt, giao tiếp nói cơ bản"],
  contactLabel: "Liên hệ",
  full: "Mở portfolio đầy đủ",
  fullNote: "Bản dài: từng hệ thống, số đo và dự án một cách chi tiết.",
  print: "In hoặc lưu PDF",
  write: "Gửi email cho tôi",
  meta: {
    title: "Tóm tắt một trang",
    description:
      "Nguyễn Song Tài trong một trang: full-stack developer tại TP. Hồ Chí Minh với hơn 5 năm ở MOSO, Ahasoft, OKXE và Sutrix. Kinh nghiệm, ba con số, kỹ năng và liên hệ.",
  },
};

export const overview: typeof en.overview = {
  ...en.overview,
  tagline: "Xây dựng hệ thống. Giải quyết vấn đề. Tạo nên những trải nghiệm số có ý nghĩa.",
  intro:
    "Tôi là Nguyễn Song Tài, Software Engineer với hơn 5 năm kinh nghiệm xây dựng sản phẩm số, nền tảng có khả năng mở rộng và hệ thống thông minh.",
  primary: "Xem các hệ thống",
  tiles: [
    { value: "5+ năm", label: "xây dựng sản phẩm web", note: "Từ tháng 11/2020, qua bốn công ty" },
    ...brief.highlights,
  ],
  facts: { status: "Trạng thái", location: "Địa điểm", localTime: "Giờ địa phương", focus: "Trọng tâm" },
};

export const meta: typeof en.meta = {
  lang: "vi",
  ogLocale: "vi_VN",
  title: "Nguyễn Song Tài — Software Engineer · Full-stack, Cloud, AI",
  description:
    "Portfolio của Nguyễn Song Tài, Software Engineer tại TP. Hồ Chí Minh với hơn 5 năm xây dựng sản phẩm web: từ frontend ở Sutrix, OKXE và Ahasoft đến full-stack, cloud và AI ở MOSO, kèm các hệ thống và số đo.",
};

export const ui: typeof en.ui = {
  skip: "Chuyển đến nội dung",
  header: {
    downloadCv: "Tải CV",
    brief: "Tóm tắt một trang",
    toDark: "Chuyển sang giao diện tối",
    toLight: "Chuyển sang giao diện sáng",
    language: "English",
    languageShort: "EN",
  },
  nav: {
    label: "Các mục",
    overview: "Tổng quan",
    experience: "Kinh nghiệm",
    systems: "Hệ thống",
    performance: "Hiệu năng",
    projects: "Dự án",
    stack: "Công nghệ",
    roadmap: "Lộ trình",
    contact: "Liên hệ",
  },
  experience: {
    note: "Bốn công ty từ tháng 11/2020, mới nhất ở trên.",
    timeline: "Dòng thời gian sự nghiệp",
    now: "nay",
    scaleNote: "Quy mô sản phẩm, kết quả của cả team",
    stack: "Công nghệ",
    results: "Kết quả",
  },
  systems: {
    note: "MOSO là sàn bất động sản PropTech gồm web cho người dùng, nền tảng video, công cụ quản trị, ứng dụng mobile và dịch vụ AI. Đây là những gì tôi đã làm ở từng phần.",
    stack: "Công nghệ",
    myRole: "Vai trò của tôi",
    select: "Các phần của nền tảng MOSO",
    scale: "Quy mô nền tảng",
  },
  performance: { before: "Trước", after: "Sau", change: "Thay đổi", page: "Trang", measured: "Nơi đo" },
  projects: {
    note: "Ba sản phẩm được trình bày chi tiết. Phần xem trước là bản dựng lại có tương tác với dữ liệu mẫu, không phải ảnh chụp sản phẩm thật.",
    open: "Mở",
    close: "Đóng",
  },
  caseStudy: {
    role: "Vai trò",
    period: "Thời gian",
    stack: "Công nghệ",
    visit: "Truy cập",
    challenge: "Bài toán",
    interface: "giao diện",
    owned: "Phần tôi trực tiếp làm",
    team: "Team và bối cảnh",
    decisions: "Quyết định kỹ thuật",
    outcomes: "Kết quả đo được",
    details: "Chi tiết kỹ thuật",
  },
  attribution: { personal: "Tôi trực tiếp làm", outcome: "Kết quả từ phần tôi làm", team: "Quy mô sản phẩm / team" },
  contact: {
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    website: "Website",
    copy: "Sao chép email",
    copied: "Đã sao chép",
    portrait: "Chân dung Nguyễn Song Tài",
  },
  footer: {
    thanks: "Cảm ơn bạn đã đọc",
    built: "Tự thiết kế và xây dựng bằng Next.js, TypeScript, Tailwind CSS và Motion.",
    source: "Xem mã nguồn",
    dateLocale: "vi-VN",
  },
};
