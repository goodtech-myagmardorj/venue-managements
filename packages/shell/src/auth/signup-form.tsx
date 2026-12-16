import Link from "next/link"

import { Button } from "@venue/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@venue/ui/components/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@venue/ui/components/field"
import { Input } from "@venue/ui/components/input"
import { cn } from "@venue/ui/lib/utils"

type SignupFormProps = React.ComponentProps<"div"> & {
  // Нэвтрэх хуудасны хаяг
  loginHref?: string
}

// Зөвхөн UI. Auth бэлэн болохоор илгээх логикийг апп-аас props-оор өгнө.
export function SignupForm({
  className,
  loginHref = "/login",
  ...props
}: SignupFormProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Бүртгүүлэх</CardTitle>
          <CardDescription>Шинэ бүртгэл үүсгэнэ</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">И-мэйл</FieldLabel>
                <Input id="email" type="email" autoComplete="email" required />
              </Field>
              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">Нууц үг</FieldLabel>
                    <Input
                      id="password"
                      type="password"
                      autoComplete="new-password"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="confirm-password">Давтах</FieldLabel>
                    <Input
                      id="confirm-password"
                      type="password"
                      autoComplete="new-password"
                      required
                    />
                  </Field>
                </Field>
                <FieldDescription>Хамгийн багадаа 8 тэмдэгт.</FieldDescription>
              </Field>
              <Field>
                <Button type="submit">Бүртгүүлэх</Button>
              </Field>
              <FieldDescription className="text-center">
                Бүртгэлтэй юу? <Link href={loginHref}>Нэвтрэх</Link>
              </FieldDescription>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
