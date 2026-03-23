"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useI18n } from "@/components/providers/I18nProvider";

export default function PrivacyPage() {
  const { dict } = useI18n();

  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[#f7f3ec] pt-36 pb-24 md:pt-48 md:pb-32">
          <div className="container-site max-w-3xl">
            <h1 className="font-headline text-[46px] leading-[0.96] tracking-[-0.035em] text-[#171717] sm:text-[58px] md:text-[78px]">
              {dict.nav.privacy}
            </h1>

            <div className="prose prose-stone mt-12 max-w-none text-[#6b655d]">
              <p>
                Ваша конфиденциальность очень важна для нас. Мы разработали эту Политику конфиденциальности, чтобы вы могли понять, как мы собираем, используем, передаем и раскрываем личную информацию.
              </p>
              <h3>Сбор информации</h3>
              <p>
                Мы собираем информацию при заполнении форм на сайте, подписке на рассылку или при личном обращении. Собранная информация включает ваше имя, адрес электронной почты, номер телефона.
              </p>
              <h3>Использование информации</h3>
              <p>Любая собранная нами информация может быть использована для:</p>
              <ul>
                <li>Персонализации вашего опыта и удовлетворения индивидуальных потребностей</li>
                <li>Предоставления персонализированного контента и туров</li>
                <li>Улучшения обслуживания клиентов и нужд поддержки</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}