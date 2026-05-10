import { XCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useNavigate } from "react-router-dom";

const PaymentFailed = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <div className="flex-1 bg-background">
        <div className="container mx-auto max-w-lg px-4 py-8">

          {/* Failed Badge */}
          <div className="mb-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
              <XCircle className="h-8 w-8 text-destructive" />
            </div>

            <h1 className="mt-4 text-2xl font-bold text-foreground">
              Payment Failed
            </h1>

            <p className="mt-1 text-muted-foreground">
              We could not verify your payment transaction.
            </p>
          </div>

          {/* Failed Card */}
          <Card className="overflow-hidden">
            <div className="bg-destructive px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="h-5 w-5 text-white" />

                  <span className="font-bold text-white">
                    Transaction Failed
                  </span>
                </div>

                <span className="rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold text-white">
                  ERROR
                </span>
              </div>
            </div>

            <CardContent className="p-6">
              <div className="space-y-4">

                <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
                  <h2 className="font-semibold text-foreground">
                    Possible Reasons
                  </h2>

                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <li>• Payment was cancelled</li>
                    <li>• Bank declined the transaction</li>
                    <li>• Network interruption occurred</li>
                    <li>• Payment was not completed in time</li>
                  </ul>
                </div>

                <div className="rounded-lg border bg-card p-4">
                  <p className="text-sm text-muted-foreground">
                    If money was deducted from your account but this page still appeared,
                    wait a few minutes and check again before making another payment.
                  </p>
                </div>

              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Button
                  onClick={() => navigate(-1)}
                  className="w-full font-semibold"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Try Payment Again
                </Button>

                <Button
                  onClick={() => navigate("/")}
                  variant="outline"
                  className="w-full"
                >
                  Back Home
                </Button>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PaymentFailed;