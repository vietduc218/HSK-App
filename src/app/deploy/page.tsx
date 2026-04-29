import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Github } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export const metadata = {
  title: "Triển khai ứng dụng | HSK Viet Học",
  description: "Hướng dẫn triển khai và lưu trữ ứng dụng của bạn.",
};

export default function DeployPage() {
  return (
    <div className="flex flex-col w-full h-full">
      <PageHeader
        title="Triển khai & Lưu trữ"
        description="Chia sẻ ứng dụng học tập của bạn và quản lý mã nguồn."
      />
      <div className="flex-grow p-4 md:p-6 space-y-6">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>Xuất bản ứng dụng lên Web</CardTitle>
            <CardDescription>
              Ứng dụng của bạn đã được cấu hình để triển khai dễ dàng lên Firebase Hosting, một dịch vụ lưu trữ web nhanh chóng và an toàn từ Google.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Xuất bản chỉ với một cú nhấp chuột</h3>
                <p className="text-muted-foreground">
                    Trong môi trường Firebase Studio, bạn sẽ thấy một nút màu xanh có chữ **"Publish"** ở góc trên cùng bên phải màn hình.
                </p>
                <p className="mt-2">
                    Chỉ cần nhấp vào nút đó, hệ thống sẽ tự động thực hiện tất cả các bước cần thiết để đưa ứng dụng của bạn lên web. Sau khi quá trình hoàn tất, bạn sẽ nhận được một đường link công khai (ví dụ: <code className="bg-muted px-1 py-0.5 rounded text-sm">your-project-id.web.app</code>) để chia sẻ với bạn bè.
                </p>
            </div>
             <p className="text-sm text-muted-foreground">
                **Lưu ý quan trọng:** Tôi là một AI và không có quyền truy cập trực tiếp vào các nút trên giao diện của bạn, vì vậy tôi không thể tự mình nhấn nút "Publish". Bạn hãy tìm nút đó và nhấn vào nó để bắt đầu quá trình triển khai nhé!
              </p>
          </CardContent>
        </Card>

        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Github />
                Lưu trữ & Sao chép mã nguồn lên GitHub
            </CardTitle>
            <CardDescription>
              GitHub là nền tảng để lưu trữ mã nguồn, theo dõi thay đổi và làm việc nhóm. Đây là cách bạn có thể sao chép toàn bộ dự án này vào tài khoản GitHub của riêng mình.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Tại sao cần GitHub?</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Lưu trữ an toàn:</strong> Tạo một bản sao lưu cho mã nguồn của bạn trên đám mây.</li>
                <li><strong>Lịch sử thay đổi:</strong> Theo dõi mọi thay đổi bạn đã thực hiện, giúp bạn dễ dàng quay lại phiên bản cũ nếu cần.</li>
                <li><strong>Hợp tác:</strong> Dễ dàng làm việc cùng người khác trên cùng một dự án.</li>
                <li><strong>Trình diễn kỹ năng:</strong> Một tài khoản GitHub hoạt động là một portfolio tuyệt vời cho các nhà phát triển.</li>
              </ul>
            </div>
            
            <Separator className="my-6" />

            <div>
              <h3 className="text-lg font-semibold mb-2">Cách đưa mã nguồn lên GitHub</h3>
              <p className="text-muted-foreground mb-4">
                Quá trình này sử dụng một công cụ dòng lệnh tên là `git`. Hầu hết các môi trường phát triển, bao gồm cả Firebase Studio, đều có giao diện đồ họa hoặc cửa sổ terminal tích hợp để thực hiện các bước này.
              </p>
              <ol className="list-decimal list-inside space-y-6">
                  <li>
                      <strong>Tạo một kho lưu trữ mới trên GitHub:</strong>
                      <ul className="list-disc list-inside ml-6 mt-2 text-muted-foreground space-y-1">
                          <li>Truy cập <a href="https://github.com/new" target="_blank" rel="noopener noreferrer" className="text-primary underline">github.com/new</a>.</li>
                          <li>Đặt tên cho kho lưu trữ của bạn.</li>
                          <li>Chọn "Private" nếu bạn muốn mã nguồn là riêng tư.</li>
                          <li><strong>Quan trọng:</strong> Không chọn khởi tạo với tệp README, .gitignore, hoặc license. Kho lưu trữ phải hoàn toàn trống.</li>
                          <li>Sao chép lại URL của kho lưu trữ (ví dụ: <code className="bg-muted px-1 py-0.5 rounded text-sm">https://github.com/your-username/your-repo-name.git</code>).</li>
                      </ul>
                  </li>
                  <li>
                      <strong>Thiết lập trong Firebase Studio:</strong>
                      <ul className="list-disc list-inside ml-6 mt-2 text-muted-foreground">
                          <li>Tìm một cửa sổ "Terminal" (dòng lệnh) tích hợp trong giao diện của Firebase Studio. Các lệnh dưới đây sẽ được chạy trong đó.</li>
                      </ul>
                  </li>
                  <li>
                      <strong>Chạy các lệnh Git trong Terminal:</strong>
                      <p className="text-muted-foreground mt-2 mb-2">Dán các lệnh sau vào terminal, thay thế `[URL_KHO_LƯU_TRỮ_CỦA_BẠN]` bằng URL bạn đã sao chép từ GitHub.</p>
                      <div className="bg-muted p-4 rounded-lg text-sm overflow-x-auto font-mono">
                          git init -b main<br/>
                          git add .<br/>
                          git commit -m "Dự án ban đầu"<br/>
                          git remote add origin [URL_KHO_LƯU_TRỮ_CỦA_BẠN]<br/>
                          git push -u origin main
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">Lưu ý: Nếu lệnh `git push` bị lỗi, có thể do nhánh chính trên GitHub có tên là `master` thay vì `main`. Hãy thử thay `main` bằng `master` trong lệnh cuối cùng.</p>
                  </li>
              </ol>
              <p className="mt-6 text-sm text-muted-foreground">
                  **Quan trọng:** Là một AI, tôi không thể chạy các lệnh này thay bạn. Firebase Studio có thể có các công cụ giao diện "Source Control" để đơn giản hóa quá trình này, nhưng các lệnh trên là phương pháp phổ quát và hiệu quả nhất.
              </p>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
