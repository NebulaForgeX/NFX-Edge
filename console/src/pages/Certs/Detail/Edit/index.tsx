import { ArrowNarrowLeftIcon, PenIcon } from "pulsoicon-react";
import { memo } from "react";
import { Badge, Button, Grid, Text } from "@radix-ui/themes";
import { PageFrame } from "@/layouts";
import { ActionBar, PageHeader, SideCard, Suspense } from "@/components";
import { FormProvider } from "react-hook-form";
import { useParams } from "react-router";
import { useTranslation } from "react-i18next";

import { routerEventEmitter } from "@/events/router";
import { CertificateEditForm, useInitCertificateForm, useEditCertificate } from "@/features/certificate";
import { useCertificateDetailById } from "@/hooks";


const CertEditPageContent = memo(({ certificateId }: { certificateId: string }) => {
  const { t } = useTranslation("certEdit");
  const { data: certificate } = useCertificateDetailById(certificateId);
  const methods = useInitCertificateForm(certificate);
  const { onSubmit, onSubmitError, isPending } = useEditCertificate(certificateId);

  return (
    <FormProvider {...methods}>
      <PageFrame>
        <PageHeader
          icon={PenIcon}
          index={t("index")}
          title={`${t("title")} — ${certificate.domain}`}
          description={t("subtitle")}
        />
        <ActionBar
          status={
            <Badge size="2" variant="surface" radius="full">
              {certificate.domain}
            </Badge>
          }
        >
          <Button variant="outline" color="gray" onClick={() => routerEventEmitter.navigateBack()}>
            <ArrowNarrowLeftIcon size={16} />
            {t("back")}
          </Button>
        </ActionBar>
        <Grid columns={{ initial: "1", lg: "minmax(0, 1fr) 18rem" }} gap="5" align="start">
          <CertificateEditForm onSubmit={onSubmit} onSubmitError={onSubmitError} isPending={isPending} />
          <SideCard icon={PenIcon} title={certificate.domain}>
            <Text size="2" color="gray">
              {t("subtitle")}
            </Text>
          </SideCard>
        </Grid>
      </PageFrame>
    </FormProvider>
  );
});

CertEditPageContent.displayName = "CertEditPageContent";

export default function CertEditPage() {
  const { t } = useTranslation("certEdit");
  const { certificateId } = useParams<{ certificateId: string }>();

  if (!certificateId) {
    routerEventEmitter.navigateBack();
    return null;
  }

  return (
    <Suspense loadingText={t("loading")}>
      <CertEditPageContent certificateId={certificateId} />
    </Suspense>
  );
}
