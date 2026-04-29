import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Github } from "lucide-react";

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
            <CardTitle>Triển khai ứng dụng lên Web</CardTitle>
            <CardDescription>
              Ứng dụng của bạn đã được cấu hình để triển khai dễ dàng lên Firebase Hosting, một dịch vụ lưu trữ web nhanh chóng và an toàn từ Google.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Triển khai chỉ với một cú nhấp chuột</h3>
                <p className="text-muted-foreground">
                    Trong môi trường Firebase Studio, bạn thường sẽ thấy một nút **"Deploy"** hoặc **"Triển khai"** ở phía trên cùng của trình chỉnh sửa.
                </p>
                <p className="mt-2">
                    Chỉ cần nhấp vào nút đó, hệ thống sẽ tự động thực hiện tất cả các bước cần thiết để đưa ứng dụng của bạn lên web. Sau khi quá trình hoàn tất, bạn sẽ nhận được một đường link công khai (ví dụ: <code className="bg-muted px-1 py-0.5 rounded text-sm">your-project-id.web.app</code>) để chia sẻ với bạn bè.
                </p>
            </div>
             <p className="text-sm text-muted-foreground">
                **Lưu ý quan trọng:** Tôi là một AI và không có quyền truy cập trực tiếp vào các nút trên giao diện của bạn, vì vậy tôi không thể tự mình nhấn nút "Deploy". Bạn hãy tìm nút đó và nhấn vào nó để bắt đầu quá trình triển khai nhé!
              </p>
          </CardContent>
        </Card>

        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Github />
                Lưu trữ mã nguồn trên GitHub
            </CardTitle>
            <CardDescription>
              GitHub là một nền tảng để lưu trữ mã nguồn của bạn, theo dõi các thay đổi và cộng tác với người khác. Nó không phải là nơi để chạy ứng dụng web của bạn.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Sự khác biệt giữa GitHub và Firebase Hosting:</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>GitHub:</strong> Dùng để lưu trữ và quản lý **mã nguồn**. Khi bạn đẩy mã lên GitHub, bạn đang tạo một bản sao lưu và lịch sử các thay đổi của dự án. Điều này rất hữu ích để làm việc nhóm và đảm bảo an toàn cho mã của bạn.</li>
                <li><strong>Firebase Hosting:</strong> Dùng để **chạy ứng dụng** của bạn trên internet để mọi người có thể truy cập. Quá trình "Deploy" sẽ lấy mã nguồn của bạn, xây dựng nó thành một ứng dụng web hoàn chỉnh và đưa nó lên mạng.</li>
              </ul>
            </div>
            <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Quy trình làm việc được đề xuất:</h3>
                <ol className="list-decimal list-inside space-y-2">
                    <li>Làm việc và thay đổi mã nguồn trong Firebase Studio.</li>
                    <li>Sử dụng các công cụ tích hợp (hoặc dòng lệnh git) để đẩy (push) mã nguồn của bạn lên một kho lưu trữ (repository) trên GitHub để lưu trữ.</li>
                    <li>Khi bạn đã sẵn sàng chia sẻ ứng dụng của mình, hãy nhấp vào nút **"Deploy"** để triển khai nó lên Firebase Hosting.</li>
                </ol>
            </div>
             <p className="text-sm text-muted-foreground">
                Tóm lại, hãy nghĩ về GitHub như là "ngân hàng" cho mã nguồn của bạn, và Firebase Hosting là "sân khấu" để trình diễn ứng dụng của bạn cho cả thế giới.
              </p>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
