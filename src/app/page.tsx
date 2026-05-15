import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      {/* Nav */}
      <header className="border-b">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <span className="text-xl font-bold text-primary">Newmax Resume</span>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">登录</Button>
            </Link>
            <Link href="/login?tab=signup">
              <Button>免费开始</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="flex flex-1 items-center justify-center py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight">
            AI 驱动的智能简历生成器
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
            输入你的工作经历、教育背景和技能，AI 自动优化内容、生成专业排版，
            一键导出 PDF 简历。支持中英文双语。
          </p>
          <Link href="/login?tab=signup">
            <Button size="lg" className="text-base px-8">
              免费创建简历
            </Button>
          </Link>

          {/* Features */}
          <div className="mt-20 grid gap-8 md:grid-cols-3 text-left">
            <div className="rounded-xl border p-6">
              <h3 className="mb-2 font-semibold">AI 智能优化</h3>
              <p className="text-sm text-muted-foreground">
                DeepSeek 驱动，自动优化工作描述、提炼要点、生成专业摘要
              </p>
            </div>
            <div className="rounded-xl border p-6">
              <h3 className="mb-2 font-semibold">精美模板</h3>
              <p className="text-sm text-muted-foreground">
                多套专业设计模板，适配不同行业，预览即所得
              </p>
            </div>
            <div className="rounded-xl border p-6">
              <h3 className="mb-2 font-semibold">PDF 导出</h3>
              <p className="text-sm text-muted-foreground">
                一键导出高质量 PDF，排版精美，可直接投递
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        Newmax Resume &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}
