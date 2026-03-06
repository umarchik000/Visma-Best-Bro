export default function Footer() {


    return (
        <>
            <footer>
                <div className="footer-wrapper">
                    <div className="container">
                        <div className="FW">
                            <div className="footer-adress">
                                <img src="/src/assets/icons/location.svg" alt="" />
                                <h1>123456, г. Тавима, ул. Морская, д. 21</h1>
                            </div>
                            <img className="Visma" src="/src/assets/icons/footer-Visma.svg" alt="" />
                            <div className="footer-socials">
                                <div className="footer-social">
                                    <img src="/src/assets/icons/Telephone.svg" alt="" />
                                    <h1>+7 (123) 456-67-89</h1>
                                </div>
                                <div className="footer-social">
                                    <img src="/src/assets/icons/gmail.svg" alt="" />
                                    <h1>order@visma.ru</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-main">
                    <div className="container">
                        <div className="FM">
                            <div className="foot-information">
                                <h1>информация о юр. лице</h1>
                                <p>
                                    ОГРН 11111111111111111 <br />
                                    ИНН 2222222222222 <br />
                                    КПП 3333333333333 <br />
                                    ОКПО 44444444444 ОКВЭД 52.24 <br />
                                    ОКТМО 5555555555555
                                </p>
                            </div>
                            <div className="foot-information">
                                <h1>Закупки</h1>
                                <p>
                                    Нормативные документы <br />
                                    Закупки на VISMA Order <br />
                                    Закупки на VISMA Tender
                                </p>
                            </div>
                            <div className="foot-information">
                                <h1>акционерам</h1>
                                <p>
                                    Устав VISMA
                                    Свидетельства госрегистрации <br />
                                    Список аффилированных лиц <br />
                                    Информация <br />
                                    Отчеты
                                </p>
                            </div>
                            <div className="foot-information">
                                <h1>о компании</h1>
                                <p>
                                    Порт сегодня <br />
                                    Характеристики порта <br />
                                    История <br />
                                    Дипломы и награды <br />
                                    Транспортная безопасность <br />
                                    Экология <br />
                                    Правовая информация
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <h1 className="Foot-h1">все права защищены АО VISMA</h1>
            </footer>

        </>
    )

}