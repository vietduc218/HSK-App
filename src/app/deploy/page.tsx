import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export const metadata = {
  title: "Triển khai ứng dụng | HSK Viet Học",
  description: "Hướng dẫn triển khai ứng dụng của bạn lên web.",
};

export default function DeployPage() {
  return (
    <div className="flex flex-col w-full h-full">
      <PageHeader
        title="Triển khai ứng dụng"
        description="Chia sẻ ứng dụng học tập của bạn với mọi người!"
      />
      <div className="flex-grow p-4 md:p-6">
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle>Sẵn sàng để chia sẻ</CardTitle>
            <CardDescription>
              Ứng dụng của bạn đã được cấu hình để triển khai dễ dàng lên Firebase Hosting, một dịch vụ lưu trữ web nhanh chóng và an toàn từ Google.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-2">Các bước chuẩn bị:</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 shrink-0" />
                  <span>
                    <strong>Cấu hình dự án:</strong> Ứng dụng của bạn đã được kết nối với một dự án Firebase. Mọi thứ đã được tự động thiết lập.
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 shrink-0" />
                  <span>
                    <strong>Tối ưu hóa:</strong> Quá trình triển khai sẽ tự động xây dựng và tối ưu hóa ứng dụng của bạn để có hiệu suất tốt nhất.
                  </span>
                </li>
              </ul>
            </div>
            
            <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Triển khai chỉ với một cú nhấp chuột</h3>
                <p className="text-muted-foreground">
                    Trong môi trường Firebase Studio, bạn thường sẽ thấy một nút **"Deploy"** hoặc **"Triển khai"** ở phía trên cùng của trình chỉnh sửa.
                </p>
                <p className="mt-2">
                    Chỉ cần nhấp vào nút đó, hệ thống sẽ tự động thực hiện tất cả các bước cần thiết để đưa ứng dụng của bạn lên web. Sau khi quá trình hoàn tất, bạn sẽ nhận được một đường link công khai (ví dụ: <code className="bg-muted px-1 py-0.5 rounded text-sm">your-project-id.web.app</code>) để chia sẻ với bạn bè.
                </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Lưu ý:</h3>
               <p className="text-muted-foreground">
                Vì tôi là một AI và không có quyền truy cập trực tiếp vào các nút trên giao diện của bạn, tôi không thể tự mình nhấn nút "Deploy". Bạn hãy tìm nút đó và nhấn vào nó để bắt đầu quá trình triển khai nhé!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
