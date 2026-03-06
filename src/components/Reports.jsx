export default function Report() {
    return (
        <>
            <main>
                <section className="Up">
                    <div className="container">
                        <h1 className="Up-h1">Главная   -   Клиентам   -   Заявка  и  перечень  документов  для  заключения   договоров</h1>
                    </div>
                </section>
                <section className="Sec-Report">
                    <div className="container">
                        <div className="report-wrapper">
                            <h1>Запрос ставки и условий погрузочно-разгрузочных работ</h1>

                            <div className="report-infos">
                                <div className="replenish">
                                    <div className="replenish-Inps">
                                        <div className="replenish-Inp">
                                            <h1>Наименование груза *</h1>
                                            <input type="text" />
                                        </div>
                                        <div className="replenish-Inp">
                                            <h1>Размер партии *</h1>
                                            <input type="text" />
                                        </div>
                                    </div>
                                    <div className="replenish-Inps">
                                        <div className="replenish-Inp">
                                            <h1>ед. измерения *</h1>
                                            <input type="text" />
                                        </div>
                                        <div className="replenish-Inp">
                                            <h1>Направление перевозки *</h1>
                                            <input type="text" />
                                        </div>
                                    </div>
                                    <div className="replenish-Inps">
                                        <div className="replenish-Inp">
                                            <h1>Пункт назначения перевозки</h1>
                                            <input type="text" />
                                        </div>
                                        <div className="replenish-Inp">
                                            <h1>Период поступления груза к перевалке</h1>
                                            <input type="text" />
                                        </div>
                                    </div>
                                    <div className="replenish-Inps">
                                        <div className="replenish-Inp">
                                            <h1>Груз поступает в порт</h1>
                                            <input type="text" />
                                        </div>
                                        <div className="replenish-Inp">
                                            <h1>Груз отправляется из порта</h1>
                                            <input type="text" />
                                        </div>
                                    </div>
                                    <div className="replenish-Inps">
                                        <div className="replenish-Inp">
                                            <h1>Размер судовой партии</h1>
                                            <input type="text" />
                                        </div>
                                        <div className="replenish-Inp">
                                            <h1>Опасность груза (класс)</h1>
                                            <input type="text" />
                                        </div>
                                    </div>

                                    <div className="replenish-Inps">
                                        <div className="replenish-Inp">
                                            <h1>Дополнительная информация о грузе:</h1>
                                            <input className="Big" type="text" />
                                        </div>
                                        <div className="replenish-Inp">
                                            <h1>Прикрепить файл</h1>
                                            <div className="Btn-Files">
                                                <button>выберите файл</button>
                                                <h1>Файл не выбран</h1>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="checking-info">
                                    <h2>Просим сообщить:</h2>

                                    <div className="checking">
                                        <div className="check">
                                            <input type="checkbox" /> 
                                            <p>Ставку ПРР</p>
                                        </div>
                                         <div className="check">
                                            <input type="checkbox" /> 
                                            <p>Срок технологического накопления груза</p>
                                        </div>
                                         <div className="check">
                                            <input type="checkbox" /> 
                                            <p>Ставку хранения груза сверх срока технологического накопления</p>
                                        </div>
                                         <div className="check">
                                            <input type="checkbox" /> 
                                            <p>Возможность приёма и перевалки груза в указанные сроки</p>
                                        </div>

                                    </div>

                                </div>


                                <div className="info-user">
                                    <h2 className="info-user-h1">Информация для обратной связи:</h2>

                                    <div className="replenish-Inps">
                                        <div className="replenish-Inp">
                                            <h1>Имя, фамилия</h1>
                                            <input type="text" />
                                        </div>
                                        <div className="replenish-Inp">
                                            <h1>Название компании *</h1>
                                            <input type="text" />
                                        </div>
                                    </div>
                                    <div className="replenish-Inps">
                                        <div className="replenish-Inp">
                                            <h1>Номер телефона/факса</h1>
                                            <input type="text" />
                                        </div>
                                        <div className="replenish-Inp">
                                            <h1>Адрес эл. почты *</h1>
                                            <input type="text" />
                                        </div>
                                    </div>
                                </div>
                                <div className="Send">
                                    <h2>Отправить</h2>
                                    <img src="/src/assets/icons/Group 7.svg" alt="" />
                                </div>

                            </div>

                        </div>
                    </div>
                </section>

            </main>
        </>
    )
}