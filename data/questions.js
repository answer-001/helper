window.QUESTION_BANK = [
  {
    "id": "q001",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "ARM Cortex-M 架构的核心特点是什么？与 Cortex-A、Cortex-R 架构的主要区别是什么？",
    "answer": "Cortex-M 架构核心特点：专为微控制器（MCU）设计，主打低功耗、低成本、实时性强；支持 Thumb/Thumb-2 指令集（代码密度高）；内置嵌套向量中断控制器（NVIC），支持多级中断嵌套与优先级管理；硬件支持睡眠模式（如 Systick 定时器），适配嵌入式实时应用场景。\n与其他架构区别：\nCortex-A：面向应用处理器（如手机、平板），支持复杂操作系统（Linux、Android），具备 MMU（内存管理单元），侧重高性能计算；\nCortex-R：面向实时处理器（如工业控制、汽车电子），侧重硬实时性，无 MMU 但有 MPU（内存保护单元）；\nCortex-M：无 MMU，部分型号有 MPU，侧重低功耗、低成本，专为单片机场景设计，不支持复杂 OS，适配 FreeRTOS 等实时操作系统。"
  },
  {
    "id": "q002",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "HAL 库与标准外设库（StdPeriph Library）的区别是什么？实际开发中如何选择？",
    "answer": "核心区别：\n设计理念：HAL 库是 “硬件抽象层”，与具体 MCU 型号解耦，兼容性强（如 STM32F1、F4、L4 系列可复用大部分代码）；标准外设库是 “寄存器封装层”，直接操作对应型号的寄存器，与具体型号绑定。\nAPI风格：HAL 库提供统一的 API 接口（如HAL_GPIO_Init、HAL_UART_Transmit），无需关注寄存器地址；标准外设库 API 与外设直接关联（如GPIO_Init、USART_SendData），需了解寄存器配置逻辑。\n开发效率：HAL 库开发速度快，适配 STM32CubeMX 工具（可视化配置生成代码）；标准外设库灵活性更高，代码执行效率略优。\n选择原则：新项目优先用 HAL 库（兼容性强、迭代支持好，适配 STM32 最新型号）；若需极致性能、对代码体积有严格要求，或维护旧项目，可选择标准外设库。"
  },
  {
    "id": "q003",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "STM32 中 GPIO 端口的工作模式有哪些？如何通过 HAL 库配置 GPIO 为推挽输出模式并控制电平翻转？",
    "answer": "GPIO 工作模式（以 STM32F4 为例）：输入模式（浮空输入、上拉输入、下拉输入、模拟输入）；输出模式（推挽输出、开漏输出）；复用功能模式（推挽 / 开漏）；Alternate 功能模式（如 UART_TX/RX、SPI_SCK 等）。\nHAL 库配置步骤：\n启用 GPIO 端口时钟（如__HAL_RCC_GPIOA_CLK_ENABLE()）；\n定义 GPIO 初始化结构体GPIO_InitTypeDef，配置参数：\n1.Pin：指定引脚（如GPIO_PIN_5）；\n2.Mode：设置为GPIO_MODE_OUTPUT_PP（推挽输出）；\n3.Pull：设置上拉 / 下拉（如GPIO_NOPULL）；\n4.Speed：输出速度（如GPIO_SPEED_FREQ_MEDIUM）；\n5.调用HAL_GPIO_Init(GPIOA, &GPIO_InitStruct)初始化；\n6.控制电平翻转：HAL_GPIO_TogglePin(GPIOA, GPIO_PIN_5)。"
  },
  {
    "id": "q004",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "STM32 的中断系统由哪部分组成？如何通过 HAL 库配置外部中断（如 GPIO 引脚触发中断）？",
    "answer": "中断系统组成：嵌套向量中断控制器（NVIC）+ 外设中断控制器（如 EXTI、UART、TIM 等）；NVIC 负责中断优先级管理（抢占优先级、响应优先级）、中断使能 / 禁用，EXTI 负责外部中断线的触发配置。\nHAL 库配置外部中断步骤：\n1).启用 GPIO 时钟和 EXTI 时钟（如__HAL_RCC_GPIOA_CLK_ENABLE()、__HAL_RCC_EXTI_CLK_ENABLE()）；\n2)配置GPIO 为中断模式（GPIO_MODE_IT_RISING上升沿触发或GPIO_MODE_IT_FALLING下降沿触发）；\n3）配置 EXTI 中断线与 GPIO 引脚映射（通过 STM32CubeMX 自动生成，或手动调用HAL_GPIO_Init关联）；\n4）配置 NVIC 中断优先级：HAL_NVIC_SetPriority(EXTI0_IRQn, 1, 0)（抢占优先级 1，响应优先级 0）；\n5）使能 NVIC 中断通道：HAL_NVIC_EnableIRQ(EXTI0_IRQn)；\n6）编写中断服务函数（如EXTI0_IRQHandler()），在函数中调用HAL_GPIO_EXTI_IRQHandler(GPIO_PIN_0)，并实现回调函数HAL_GPIO_EXTI_Callback(uint16_t GPIO_Pin)处理中断逻辑。"
  },
  {
    "id": "q005",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "FreeRTOS 中任务的状态有哪些？任务调度算法是什么？",
    "answer": "任务状态：就绪态（Ready）、运行态（Running）、阻塞态（Blocked，如延时、等待信号量 / 消息队列）、挂起态（Suspended，需通过vTaskResume()唤醒）、删除态（Deleted）。\n调度算法：基于优先级的抢占式调度 + 时间片轮转调度（同优先级任务）；\n抢占式调度：高优先级任务就绪时，立即抢占低优先级任务的 CPU 使用权；\n时间片轮转：同优先级任务按配置的时间片（configTICK_RATE_HZ决定，默认 1ms）轮流执行，直到任务阻塞或时间片耗尽。"
  },
  {
    "id": "q006",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "FreeRTOS 中消息队列、信号量、互斥锁的作用分别是什么？它们的区别是什么？",
    "answer": "核心作用：\n消息队列（Queue）：用于任务间数据传输（如整形、结构体、指针等），支持多任务发送 / 接收，可设置超时时间；\n信号量（Semaphore）：用于资源计数（如共享外设数量）或事件同步（如通知任务某个事件发生）；\n互斥锁（Mutex）：专门用于解决临界资源竞争问题，支持优先级继承机制（避免优先级翻转）。\n关键区别：\n数据传输：消息队列可传递具体数据，信号量 / 互斥锁仅传递 “状态”（无数据负载）；\n优先级继承：互斥锁支持优先级继承（低优先级任务持有互斥锁时，临时提升优先级，避免高优先级任务被中等优先级任务阻塞），信号量不支持；\n使用场景：数据传输用消息队列；资源计数 / 事件同步用信号量；临界资源保护（如访问共享内存、外设）用互斥锁。"
  },
  {
    "id": "q007",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "如何在 FreeRTOS 中创建一个任务？任务函数的编写规范是什么？",
    "answer": "任务创建步骤（动态创建）：\n定义任务句柄：TaskHandle_t xTaskHandle = NULL；\n调用创建函数：xTaskCreate(vTaskFunction, \"TaskName\", STACK_SIZE, pvParameters, uxPriority, &xTaskHandle)；\n参数说明：vTaskFunction（任务函数名）、TaskName（任务名称）、STACK_SIZE（栈大小，单位为字）、pvParameters（传递给任务的参数）、uxPriority（任务优先级）、xTaskHandle（任务句柄）。\n任务函数编写规范：\n函数返回类型必须为void，参数为void*（如void vTaskFunction(void* pvParameters)）；\n函数内部必须包含无限循环（for(;;)或while(1)），不能返回（否则会导致任务删除并释放栈空间）；\n循环中需包含阻塞操作（如vTaskDelay()、xQueueReceive()等），避免占用 CPU（若无阻塞，会一直占用 CPU，导致同优先级其他任务无法执行）；\n若需传递参数，通过pvParameters转换类型（如uint32_t param = *(uint32_t*)pvParameters）。"
  },
  {
    "id": "q008",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "FreeRTOS 中什么是优先级翻转？如何通过互斥锁解决？",
    "answer": "优先级翻转定义：高优先级任务因等待低优先级任务持有的临界资源，被中等优先级任务抢占 CPU，导致高优先级任务无法及时执行的现象。\n示例：任务 A（高优先级）需访问串口（临界资源），任务 B（低优先级）正在使用串口，任务 C（中等优先级）就绪后抢占任务 B 的 CPU，此时任务 A 需等待任务 B 释放串口，但任务 B 被任务 C 阻塞，导致任务 A 迟迟无法执行。\n互斥锁解决原理：互斥锁支持 “优先级继承” 机制，当低优先级任务持有互斥锁时，若高优先级任务请求该互斥锁，低优先级任务的优先级会临时提升至与高优先级任务相同，直到释放互斥锁，避免被中等优先级任务抢占，从而解决优先级翻转。"
  },
  {
    "id": "q009",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "FreeRTOS 中任务栈溢出的原因是什么？如何避免和排查？",
    "answer": "溢出原因：\n栈大小配置过小（STACK_SIZE不足），任务运行中局部变量、函数调用栈深度超过栈容量；\n任务中使用大量全局变量或动态内存分配（malloc），导致内存碎片化；\n中断服务函数中调用了占用栈空间较大的函数，或中断嵌套过深。\n避免与排查方法：\n合理配置栈大小：根据任务复杂度估算（如包含多个函数调用、大数组的任务，栈大小设为 2048 字以上）；\n启用FreeRTOS栈溢出检测功能（配置configCHECK FOR_STACK_OVERLOW = 1或2），溢出时触发断言或回调函数；\n减少任务中局部变量的大小，避免递归调用（递归会占用大量栈空间）；\n使用调试工具（如 J-Link、STM32CubeMonitor）查看任务栈使用情况，优化栈配置。"
  },
  {
    "id": "q010",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "I2C、SPI、UART 三种通信协议的区别是什么？分别适用于什么场景？",
    "answer": "协议\n通信线\n通信方式\n速率\n主从结构\n适用场景\nUART\nTX（发送）、RX（接收）、GND（共地）\n异步通信（无时钟线，需约定波特率）\n中等（最高约 1Mbps）\n点对点（支持多从机但需地址区分）\n远距离数据传输（如串口打印、模块通信）、对速率要求不高的场景（如 GPS 模块、蓝牙模块 AT 指令交互）\nI2C\nSCL（时钟线）、SDA（数据线）、GND\n同步通信（时钟线同步数据）\n中等（标准模式100Kbps、快速模式 400Kbps）\n多主多从（通过从机地址区分）\n短距离、多从机场景（如传感器、EEPROM、LCD 屏，如 AT24C02 存储器、MPU6050 传感器）\nSPI\nSCK（时钟）、MOSI（主机发从机收）、MISO（从机发主机收）、CS（片选，多从机时需多个 CS）\n同步通信（时钟线同步）\n高速（最高可达几十 Mbps）\n一主多从（通过 CS 线选择从机）\n高速数据传输场景（如 SPI Flash、OLED 屏、ADC 芯片，对速率要求高的外设）"
  },
  {
    "id": "q011",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "如何基于 STM32 HAL 库编写 I2C 从机设备（如 AT24C02 EEPROM）的驱动？核心步骤是什么？",
    "answer": "AT24C02 是 I2C 接口的 EEPROM（存储容量 256 字节），驱动核心是实现 “写数据” 和 “读数据” 功能，步骤如下：\n配置 I2C 外设（通过 STM32CubeMX 配置 I2C 时钟、引脚、从机地址，生成 HAL 库初始化代码）；\n写数据函数（AT24C02_WriteByte(uint8_t addr, uint8_t data)）：\n调用HAL_I2C_Master_Transmit(&hi2c1, AT24C02_ADDR, &addr, 1, 100)，发送存储地址（addr）；\n调用HAL_I2C_Master_Transmit(&hi2c1, AT24C02_ADDR, &data, 1, 100)，发送要写入的数据；\n延时等待 EEPROM 内部写周期（约 5ms）。\n读数据函数（AT24C02_ReadByte(uint8_t addr)）：\n先发送存储地址：HAL_I2C_Master_Transmit(&hi2c1, AT24C02_ADDR, &addr, 1, 100)；\n切换为读模式，接收数据：HAL_I2C_Master_Receive(&hi2c1, AT24C02_ADDR | 0x01, &data, 1, 100)；\n返回读取到的数据。\n封装页写、页读函数（AT24C02 支持 8 字节页写，可提高写入效率）。\n关键注意事项：I2C 从机地址需正确（AT24C02 默认地址为 0xA0，可通过硬件引脚修改）；写操作后需等待内部写周期完成，否则会导致写失败。"
  },
  {
    "id": "q012",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "NEC 红外协议的帧格式是什么？如何基于 STM32 的定时器输入捕获功能解析 NEC 红外遥控器的键值？",
    "answer": "NEC 红外协议帧格式（38KHz 载波调制）：\n引导码：9ms 高电平 + 4.5ms 低电平（表示帧开始）；\n地址码：16 位（8 位地址 + 8 位地址反码，用于区分不同设备）；\n数据码：16 位（8 位数据 + 8 位数据反码，用于区分按键）；\n停止位：0.5625ms 高电平。\n位数据编码规则：\n逻辑 1：0.5625ms 高电平 + 1.6875ms 低电平；\n逻辑 0：0.5625ms 高电平 + 0.5625ms 低电平。\nSTM32 定时器输入捕获解析步骤：\n配置定时器为输入捕获模式（如 TIM2_CH1），捕获红外接收引脚（如 PA0）的电平变化；\n开启定时器中断，在中断回调函数中记录每次电平跳变的时间戳（通过__HAL_TIM_GET_COUNTER(&htim2)获取）；\n计算相邻两次跳变的时间差，识别引导码、地址码、数据码：\n引导码判断：高电平时间约 9ms，低电平时间约 4.5ms；\n位数据判断：低电平时间约 1.6875ms 为逻辑 1，约 0.5625ms 为逻辑 0；\n校验地址码（地址与地址反码异或为 0xFF）和数据码（数据与数据反码异 或为 0xFF），校验通过则保存键值。"
  },
  {
    "id": "q013",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "什么是 GPIO 模拟 I2C？与硬件 I2C 相比有什么优缺点？",
    "answer": "GPIO 模拟 I2C：通过软件控制两个 GPIO 引脚（模拟 SCL、SDA），按照 I2C 协议的时序（如 SCL 高电平时 SDA 稳定，SCL 低电平时 SDA 可变化）实现数据传输，无需使用 STM32 的硬件 I2C 外设。\n优缺点：\n优点：灵活性高（可使用任意 GPIO 引脚，不受硬件 I2C 引脚限制）；适配性强（可自定义时序，兼容非标准 I2C 设备）；硬件 I2C 外设故障时可作为备用方案。\n缺点：占用 CPU 资源（需通过延时函数精准控制时序，期间 CPU 无法执行其他任务）；传输速率低于硬件 I2C（软件延时精度有限，难以实现高速模式）；代码复杂度略高（需手动实现 I2C 时序逻辑）。"
  },
  {
    "id": "q014",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "C 语言中 static 关键字的作用是什么？（全局变量、局部变量、函数）。",
    "answer": "修饰局部变量：\n存储位置：从栈区转移到静态数据区，程序运行期间一直存在（生命周期与程序一致）；\n初始化：默认初始化为 0，仅初始化一次（下次函数调用时保留上次的值）；\n作用域：仅限于定义该变量的函数内部。\n修饰全局变量：\n作用域：仅限于当前源文件（.c 文件），其他源文件无法通过extern声明访问；\n避免全局变量命名冲突（不同文件可定义同名 static 全局变量）。\n修饰函数：\n作用域：仅限于当前源文件，其他源文件无法调用；\n隐藏函数实现，避免函数命名冲突。"
  },
  {
    "id": "q015",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "C++ 中面向对象的三大特性是什么？请分别解释并举例说明。",
    "answer": "封装：将数据（成员变量）和操作数据的方法（成员函数）封装在类中，隐藏内部实现细节，仅通过公共接口（public 成员）与外部交互；\n示例：定义Sensor类，成员变量data（私有），通过readData()（公有）读取数据，外部无法直接修改data，保证数据安全性。\n继承：子类（派生类）继承父类（基类）的成员变量和成员函数，减少代码冗余，支持代码复用；\n示例：TemperatureSensor类继承Sensor类，复用Sensor的init()、calibrate()方法，新增getTemperature()方法实现温度采集。\n多态：同一接口（如父类虚函数）在不同子类中有不同实现，运行时根据对象类型动态调用对应方法；\n示例：父类Sensor定义虚函数virtual float readValue() = 0，子类TemperatureSensor实现为读取温度，HumiditySensor实现为读取湿度，通过父类指针调用readValue()时，自动执行子类的实现。"
  },
  {
    "id": "q016",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "C++ 中虚函数和纯虚函数的区别是什么？什么是抽象类？",
    "answer": "虚函数：\n定义：在父类中用virtual关键字声明的函数（如virtual void func()），可在子类中重写；\n特点：父类中提供默认实现，子类可选择重写或继承；通过父类指针 / 引用调用时，根据对象实际类型动态绑定函数。\n纯虚函数：\n定义：虚函数后加= 0（如virtual void func() = 0），父类中不提供实现；\n特点：子类必须重写纯虚函数，否则子类仍为抽象类。\n抽象类：包含纯虚函数的类称为抽象类；\n特点：无法实例化对象（不能直接创建AbstractClass obj），只能作为基类被继承；\n用途：定义接口规范（如Sensor抽象类定义readValue()接口，子类必须实现具体采集逻辑）。"
  },
  {
    "id": "q017",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "嵌入式开发中常用的设计模式有哪些？请举例说明单例模式的应用场景和实现方式。",
    "answer": "嵌入式常用设计模式：单例模式、工厂模式、状态机模式、观察者模式、策略模式。\n单例模式：\n核心思想：确保一个类仅有一个实例，并提供一个全局访问点。\n应用场景：嵌入式中需唯一实例的模块（如串口驱动、SPI 驱动、日志系统、 数据库连接），避免多个实例导致资源冲突（如串口同时被多个任务操作）。\n实现方式（C++，线程安全）：\nclass UARTDriver {\nprivate:\n// 私有构造函数（禁止外部创建对象）\nUARTDriver() {\n// 初始化串口硬件\nHAL_UART_Init(&huart1);\n}\n// 禁止拷贝构造和赋值运算符\nUARTDriver(const UARTDriver&) = delete;\nUARTDriver& operator=(const UARTDriver&) = delete;\npublic:\n// 全局访问点（静态成员函数）\nstatic UARTDriver& getInstance() {\n// 局部静态变量，线程安全（C++11及以上）\nstatic UARTDriver instance;\nreturn instance;\n}\n// 串口发送数据接口\nvoid sendData(uint8_t* data, uint16_t len) {\nHAL_UART_Transmit(&huart1, data, len, 100);\n}\n};\n调用方式：UARTDriver::getInstance().sendData(data, len)。"
  },
  {
    "id": "q018",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "Qt 的核心框架是什么？Qt 信号与槽机制的原理是什么？",
    "answer": "Qt 核心框架：基于 C++ 的跨平台应用框架，核心是 “信号与槽”（事件通信机制）、元对象系统（MOC）、Qt Widgets（桌面 GUI 组件）、Qt Network（网络通信）、Qt Core（核心功能如容器、定时器）等模块。\n信号与槽机制原理：\n信号（Signal）：对象状态变化时发出的通知（如按钮被点击时发出clicked()信号）；\n槽（Slot）：接收信号并执行的函数（如按钮点击后执行onButtonClicked()函数）；\n关联方式：通过connect()函数将信号与槽绑定（如connect(btn, &QPushButton::clicked, this, &MainWindow::onButtonClicked)）；\n底层实现：Qt 通过元对象编译器（MOC）对包含Q_OBJECT宏的类进行预处理，生成元对象代码（如信号发射函数、槽函数索引），运行时通过元对象系统动态查找并调用槽函数；支持一对一、一对多、多对一的关联，且信号与槽的参数类型需匹配。"
  },
  {
    "id": "q019",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "如何使用 Qt 实现跨平台（Windows、Linux、Mac）的串口通信？核心步骤是什么？",
    "answer": "Qt 通过QSerialPort类实现跨平台串口通信，无需关注底层操作系统差异，步骤如下：\n1）.在.pro 文件中添加串口模块：QT += serialport；\n2).枚举可用串口：\nQList<QSerialPortInfo> portList = QSerialPortInfo::availablePorts();\nforeach (QSerialPortInfo info, portList) {\nqDebug() << \"串口名称：\" << info.portName();\n}\n3).配置串口参数并打开:\n.发送数据：serial.write(\"Hello Qt SerialPort\", 16)；\n.接收数据（通过信号与槽）：\n6).关闭串口：serial.close()。"
  },
  {
    "id": "q020",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "Qt 中如何实现多线程？为什么不建议在子线程中操作 UI 组件？",
    "answer": "Qt 多线程实现方式（推荐使用QThread+QObject）：\n定义工作类（继承QObject），在类中实现耗时操作（如数据采集、网络通信）；\n创建QThread对象和工作类对象；\n将工作类对象移动到子线程：worker->moveToThread(&thread)；\n连接信号与槽（如启动线程、停止线程、传递结果）；\n启动线程：thread.start()；\n示例代码：\n// 工作类\nclass Worker : public QObject {\nQ_OBJECT\npublic slots:\nvoid doWork() {\n// 耗时操作（如循环采集传感器数据）\nfor (int i = 0; i < 10; i++) {\nQThread::sleep(1);\nemit resultReady(i); // 发送结果信号\n}\n}\nsignals:\nvoid resultReady(int result);\n};\n// 主线程中使用\nQThread thread;\nWorker worker;\nworker.moveToThread(&thread);\nconnect(&thread, &QThread::started, &worker, &Worker::doWork);\nconnect(&worker,&Worker::resultReady,this, &MainWindow::handleResult);\nconnect(&thread, &QThread::finished, &worker, &QObject::deleteLater);\nthread.start();\n不建议子线程操作 UI 组件的原因：\nQt 的 UI 组件（如QPushButton、QLabel）是非线程安全的，仅允许主线程（UI 线程）访问；子线程直接操作 UI 会导致内存访问冲突、界面卡顿、程序崩溃等问题；\n解决方案：子线程通过信号发送数据，主线程通过槽函数接收数据并更新 UI（信号与槽机制会自动处理线程间通信）。"
  },
  {
    "id": "q021",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "Qt 中如何实现与 MySQL 数据库的连接和数据操作（增删改查）？",
    "answer": "步骤如下：\n、在.pro 文件中添加数据库模块：QT += sql；\n、连接 MySQL 数据库：\n、数据操作（使用QSqlQuery）：\n插入数据（增）\n查询数据（查）\n更新数据（改）：\n删除数据（删）：\n4）、关闭数据库连接：db.close()。"
  },
  {
    "id": "q022",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "Linux 中进程与线程的区别是什么？进程间通信（IPC）有哪些方式？",
    "answer": "进程与线程的区别：\n维度\n进程\n线程\n资源分配\n独立地址空间（代码段、数据段、堆、栈），资源占用多\n共享进程的地址空间，仅拥有独立栈空间和寄存器上下文，资源占用少\n调度单位\n操作系统调度的基本单位（有独立 PID）\n进程内的调度单位（无独立 PID，有 TID），调度开销小\n通信方式\n需通过 IPC 机制（如管道、消息队列）\n可直接访问进程共享资源（如全局变量），通信简单\n稳定性\n一个进程崩溃不影响其他进程\n一个线程崩溃可能导致整个进程崩溃\n进程间通信（IPC）方式：\n管道（Pipe）：半双工，仅支持父子进程或兄弟进程间通信；\n命名管道（FIFO）：半双工，支持无亲缘关系的进程间通信；\n消息队列（Message Queue）：按消息类型发送 / 接收数据，支持异步通信；\n共享内存（Shared Memory）：进程共享同一块物理内存，通信速率最快（需配合信号量实现同步）；\n信号量（Semaphore）：主要用于进程间同步与互斥，不传递数据；\n套接字（Socket）：支持跨网络的进程间通信（如 TCP/UDP），也可用于本地进程通信（UNIX 域套接字）。"
  },
  {
    "id": "q023",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "Linux 中如何创建线程？线程同步的方式有哪些？",
    "answer": "创建线程方式（使用 POSIX 线程库 pthread）：\n1）、包含头文件：#include <pthread.h>；\n2）、定义线程函数（返回类型为void*，参数为void*）：\nvoid* threadFunc(void* arg)\n{\nprintf(\"子线程执行：%s\\n\", (char*)arg); pthread_exit(NULL); // 退出线程\n}\n3）、创建线程：\n4）、编译时需链接 pthread 库：gcc thread.c -o thread -lpthread。\n线程同步方式：\n互斥锁（pthread_mutex_t）：保护临界资源，确保同一时间只有一个线程访问（如pthread_mutex_lock加锁、pthread_mutex_unlock解锁）；\n条件变量（pthread_cond_t）：用于线程间事件同步（如线程 A 等待线程 B 的信号，pthread_cond_wait等待、pthread_cond_signal唤醒）；\n信号量（sem_t）：可用于线程间同步与资源计数（如sem_wait等待、sem_post释放）；\n读写锁（pthread_rwlock_t）：区分读操作和写操作，支持多线程同时读，仅允许一个线程写，提高读操作效率。"
  },
  {
    "id": "q024",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "Linux 中 Socket 网络编程（TCP）的流程是什么？如何实现一个简单的 TCP 服务器和客户端？",
    "answer": "TCP 服务器流程：\n1）、创建套接字（socket）：int sockfd = socket(AF_INET, SOCK_STREAM, 0)；\nAF_INET：IPv4 协议；SOCK_STREAM：TCP 流式套接字；\n绑定端口（bind）：配置服务器地址结构体，绑定 IP 和端口；\n监听连接（listen）：listen(sockfd, 5)（5 为最大等待连接数）；\n接受连接（accept）：阻塞等待客户端连接，返回新的通信套接字；\nstruct sockaddr_in clnt_addr;\nsocklen_t clnt_len = sizeof(clnt_addr);\nint connfd = accept(sockfd, (struct sockaddr*)&clnt_addr, &clnt_len);\n数据收发（read/write）：通过connfd与客户端通信；\n关闭套接字（close）：close(connfd)（关闭通信套接字）、close(sockfd)（关闭监听套接字）。\nTCP 客户端流程：\n创建套接字（socket）：int sockfd = socket(AF_INET, SOCK_STREAM, 0)；\n连接服务器（connect）：配置服务器地址结构体，发起连接；\n3）数据收发（read/write）；\n4）关闭套接字（close）：close(sockfd)。\n关键函数说明：htonl/htons（主机字节序转网络字节序）、inet_addr（IP 字符串转网络字节序）。"
  },
  {
    "id": "q025",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "示波器在嵌入式开发中的常用场景有哪些？如何用示波器判断 UART 通信是否正常？",
    "answer": "示波器常用场景：\n测量信号电平（如 GPIO 输出高 / 低电平是否符合预期）；\n观察信号时序（如 I2C 的 SCL/SDA、SPI 的 SCK/MOSI 时序是否正确）；\n检测信号噪声（如电源纹波、高频干扰）；\n排查通信故障（如 UART、SPI 数据传输是否正常）；\n测量脉冲宽度（如红外信号的引导码、位数据时长）。\n用示波器判断 UART 通信正常的方法：\n连接方式：将示波器探头接地夹接开发板 GND，探头接 UART_TX 引脚；\n配置示波器：设置通道为 DC 耦合，调整时基（如 1ms/div）和电压量程（如 5V/div）；\n关键观察点：\n空闲电平：UART_TX 空闲时为高电平（符合 RS-232 标准）；\n数据帧结构：发送数据时，先出现起始位（低电平），再是 8 位数据位、1 位停止位（高电平），无校验位时总时长 = 10 / 波特率（如 9600bps 时，每帧约 1.04ms）；\n数据正确性：对比发送的数据与示波器显示的电平变化（如发送 0x00 时，起始位 + 8 位低电平 + 停止位；发送 0xFF 时，起始位 + 8 位高电平 + 停止位）；\n异常判断：若没有起始位 / 停止位、电平不稳定、帧时长与波特率不匹配，说明 UART 通信异常（可能是波特率配置错误、引脚接线错误、硬件故障）。"
  },
  {
    "id": "q026",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "逻辑分析仪与示波器的区别是什么？如何用逻辑分析仪解析 I2C 通信数据？",
    "answer": "维度\n示波器\n逻辑分析仪\n测量对象\n模拟信号（连续电压变化，如正弦波、脉冲信号）\n数字信号（离散电平，仅高 / 低逻辑）\n通道数\n少（2-4 通道常见）\n多（16-32 通道常见）\n采样率\n高（几十 MHz - 几百 MHz）\n极高（几百 MHz - 几 GHz），支持并行采集\n用途\n观察信号幅度、噪声、波形失真\n分析数字总线时序、解码协议（I2C/SPI/UART）、并行数据传输\n用逻辑分析仪解析 I2C 通信数据的步骤：\n1）、连接：将逻辑分析仪的 SCL 通道接 I2C_SCL 引脚，SDA 通道接 I2C_SDA 引脚，GND 接开发板 GND；\n2）、配置逻辑分析仪：\n选择 I2C 解码协议，设置 SCL/SDA 对应的通道；\n设置采样率（高于 I2C 通信速率的 10 倍以上，如 400Kbps 的 I2C 设置采样率 4MHz）；\n设置逻辑电平阈值（如 3.3V 系统设置 1.65V 为阈值，高于为 1，低于为 0）；\n3）、采集数据：启动逻辑分析仪和 I2C 通信，采集 SCL 和 SDA 的电平变化；\n4）、解码分析：逻辑分析仪自动解析出 I2C 的从机地址、读写方向、数据字节、ACK/NACK 信号，对比预期数据判断通信是否正常（如是否成功写入 / 读取 AT24C02 的数据）。"
  },
  {
    "id": "q027",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "嵌入式开发中常见的硬件故障有哪些？如何通过万用表排查电源故障？",
    "answer": "常见硬件故障：\n电源故障（如电压不稳、无输出、纹波过大）；\n引脚接线错误（如 I2C_SCL/SDA 接反、UART_TX/RX 接反）；\n焊接故障（如虚焊、短路、焊锡桥）；\n外设故障（如传感器损坏、模块未上电）；\n静电损坏（如 MCU 引脚被静电击穿）。\n万用表排查电源故障的方法：\n测量电源输出电压：将万用表调至直流电压档（如 20V 档），红表笔接电源正极（如 3.3V），黑表笔接 GND，测量电压是否在预期范围内（如 3.3V 电源应在 3.2V-3.4V 之间）；\n测量电源纹波：将万用表调至交流电压档（如 2V 档），同样接电源正负极，测量纹波电压（一般应小于 100mV，过大可能导致 MCU 复位、通信异常）；\n检查电源短路：将万用表调至蜂鸣档（二极管档），红表笔接电源正极，黑表笔接 GND，若蜂鸣器响或电阻接近 0，说明电源短路（可能是 PCB 板短路、外设短路）；\n检查电源负载：断开外设，单独测量电源电压，若电压恢复正常，说明外设过载导致电源电压拉低。"
  },
  {
    "id": "q028",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "ESP8266 WiFi 模块的工作模式有哪些？如何通过 AT 指令实现 ESP8266 连接 WiFi 并与服务器建立 TCP 连接？",
    "answer": "ESP8266 工作模式：\nStation 模式（STA）：模块作为客户端连接路由器或 AP；\nSoftAP 模式：模块作为 AP，其他设备连接模块；\nSTA+SoftAP 模式：同时支持 STA 和 SoftAP 模式。\nAT 指令实现 TCP 连接步骤（STA 模式）：\n复位模块：发送AT+RST，返回OK表示模块正常；\n设置工作模式：发送AT+CWMODE=1（设置为 STA 模式），返回OK；\n连接 WiFi：发送AT+CWJAP=\"WiFi名称\",\"WiFi密码\"，返回WIFI CONNECTED和WIFI GOT IP表示连接成功；\n建立 TCP 连接：发送AT+CIPSTART=\"TCP\",\"服务器IP\",服务器端口（如AT+CIPSTART=\"TCP\",\"192.168.1.100\",8888），返回CONNECT表示连接成功；\n发送数据：发送AT+CIPSEND=数据长度（如AT+CIPSEND=10），模块返回>后，发送数据（如Hello TCP），返回SEND OK表示发送成功；\n关闭连接：发送AT+CIPCLOSE，返回CLOSED表示连接关闭。"
  },
  {
    "id": "q029",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "AT 指令集的核心作用是什么？如何处理 AT 指令的响应结果？",
    "answer": "AT 指令集核心作用：AT（Attention）指令是用于控制调制解调器、WiFi 模块、蓝牙模块等外设的标准化指令集，通过串口（UART）发送文本指令，模块返回响应结果，无需关注模块内部硬件实现，快速实现模块功能配置（如连接网络、发送数据）。\n处理 AT 指令响应结果的方法：\n同步等待响应：发送 AT 指令后，等待模块返回响应（设置超时时间，如 1 秒），根据响应内容判断执行结果；\n成功响应：如OK（指令执行成功）、CONNECT（连接成功）、SEND OK（数据发送成功）；\n失败响应：如ERROR（指令错误）、CONNECT FAIL（连接失败）、TIMEOUT（超时）；\n2）解析响应数据：对于返回数据的指令（如AT+CWJAP?查询 WiFi 连接状态、AT+CIPRECVDATA接收 TCP 数据），需解析响应中的关键信息（如 IP 地址、接收的数据长度和内容）；\n3）异常处理：\n超时处理：若超过设定时间未收到响应，重新发送指令或复位模块；\n错误重试：收到ERROR后，检查指令格式（如参数是否正确、是否以 \\r\\n 结尾），重新发送；"
  },
  {
    "id": "q030",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "NB-IoT 和 LoRa 的核心特点是什么？它们的应用场景有哪些？",
    "answer": "NB-IoT（窄带物联网）核心特点：\n低功耗：采用 PSM（省电模式）和 eDRX（扩展不连续接收）技术，待机时间可达数年；\n广覆盖：信号穿透能力强（可穿透墙体、地下室），覆盖范围是 GSM 的 2-3 倍；\n大容量：单小区可支持数万个连接（适用于海量设备接入）；\n低速率：上行速率最高 160Kbps，下行速率最高 250Kbps，适用于小数据量传输；\n低成本：模块价格低，无需自建基站（依托运营商网络）。\nLoRa（远距离无线电）核心特点：\n远距离：无遮挡情况下传输距离可达数公里（郊区）；\n低功耗：发射功率低（10-20dBm），待机时间长；\n抗干扰：采用扩频通信技术，抗干扰能力强；\n低成本：无需依赖运营商网络，可自建网关，部署灵活；\n低速率：速率范围 0.3Kbps-50Kbps，适用于小数据量、低频次传输。\n应用场景：\nNB-IoT：智能水表、智能电表、燃气表（抄表数据上传）、共享单车（定位与状态上报）、城市路灯监控、冷链物流温度监测；\nLoRa：工业传感器网络（如车间温湿度、压力监测）、智慧农业（土壤湿度、光照监测）、智能家居（低功耗设备远程控制）、社区安防（门窗传感器、烟雾报警器）。"
  },
  {
    "id": "q031",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "有使用过WTK GUI 工具使用？",
    "answer": "是的，工作中有涉及到WTK GUI开发工具，我在项目中主要使用WTK进行嵌入式设备的图形界面开发。WTK（Windows Tool Kit） 是Windows平台下常用的GUI开发工具：\n工具定位：WTK（Widget Toolkit）是嵌入式领域轻量级 GUI 开发工具，适配 MCU/MPU 级嵌入式设备，支持 C/C++ 开发，主打低资源占用、易移植性。\n核心使用流程：\n基于 XML / 配置文件定义 UI 布局（如按钮、文本框、列表等控件）；\n通过 C++ API 绑定控件事件（如点击、刷新）；\n适配底层显示驱动（LCD）和输入设备（按键 / 触摸屏）；\n编译烧录后调试 UI 渲染和交互逻辑。\n注意：开发时需注意内存占用（避免控件过多导致栈溢出）、刷新率优化（减少无效重绘）、多任务适配（通过信号量 / 互斥锁保证 UI 线程安全）。"
  },
  {
    "id": "q032",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "STM32 与 51 单片机核心区别？",
    "answer": "1. 架构性能差异\n“STM32基于ARM Cortex-M内核，32位架构，主频72-400MHz+，适合运行复杂算法和操作系统；51是8位架构，通常12-24MHz，适合简单顺序控制。”\n2. 开发体验对比\n“STM32有丰富的HAL/LL库、CubeMX可视化配置，开发速度快；51需要直接操作寄存器，底层但学习成本高。”\n3. 外设资源差距\n“STM32集成USB、Ethernet、CAN等现代接口，支持多任务；51主要是UART、SPI、I2C等基础外设。”\n4. 功耗管理能力\n“STM32有多种低功耗模式（μA级），适合电池设备；51功耗控制相对简单。”选STM32的场景，当项目需要：\n1. 复杂功能：如GUI界面、网络通信\n2. 实时性要求：精确时序控制\n3. 丰富外设：同时使用多种接口\n4. 后续扩展：产品可能升级功能”\n例：智能家居网关（需要Wi-Fi+触摸屏）\n选51的场景，当项目注重：\n1. 极致成本：量产价格敏感\n2. 简单控制：开关、计数、简单逻辑\n3. 稳定可靠：多年验证的架构\n4. 低功耗基础应用”\n例：遥控器、温控器、LED控制器"
  },
  {
    "id": "q033",
    "source": "嵌入式高频面试题库（1.13）",
    "category": "STM32 单片机与 ARM Cortex-M 架构",
    "question": "嵌入式项目常见问题及解决思路？",
    "answer": "硬件通信异常（SPI/IIC/ 串口）：\n问题：数据传输丢包、乱码、时序错误；\n解决：\n硬件层：检查接线（上拉电阻 / IIC 必须接，SPI 片选信号）、电源稳定性；\n软件层：核对通信时序（如 SPI 时钟极性 / 相位）、增加校验（CRC / 奇 偶校验）、超时重传机制；\n调试手段：用逻辑分析仪抓取时序，对比手册修正代码。\n2. 内存溢出 / 程序跑飞\n问题：局部变量栈溢出、指针越界、中断嵌套过深；\n解决：\n优化内存分配：减少大数组栈分配，改用全局 / 动态内存（注意嵌入式内存碎片）；\n代码规范：指针操作前判空，中断函数简化逻辑（避免耗时操作）；\n调试手段：使用 MDK/STM32CubeIDE 的栈监控、硬件看门狗（WDT）防止程序卡死。\n3.低功耗模式下外设异常\n问题：进入低功耗后串口 / SPI 无法唤醒、时钟丢失；\n解决：\n配置正确的时钟源（如低速外部时钟 LSE）；\n休眠前关闭非必要外设时钟，唤醒后重新初始化外设；\n选择合适的唤醒源（如外部中断、RTC 闹钟）。\nTCP 通讯（嵌入式）\n1.实现方式：\n硬件：STM32 通过以太网外设（如 LAN8720）或 WiFi 模块（ESP8266/ESP32）接入网络；\n软件：基于 LwIP（轻量级 TCP/IP 协议栈）实现，支持 C++ 封装 Socket 接口。\n核心流程（C++ 封装示例）："
  },
  {
    "id": "q034",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "介绍一下I2C？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q035",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "单片机程序烧录怎么烧的？用bootloader吗？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q036",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "PWM的精度是多少？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q037",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "FreeRTOS的任务优先级怎么分配？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q038",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "数组和链表的区别，vector和list呢？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q039",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "线程和进程的区别？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q040",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "项目中最大的难题？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q041",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "线程死锁怎么解决？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q042",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "用过DSP吗，FPGA呢？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q043",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "I2C的从机怎样向主机确定已经建立连接？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q044",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "用的C++是11之前还是之后，之前和之后有什么变化，用过之后的什么特殊功能？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q045",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "Qt的原对象系统？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q046",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "Qt控件关闭的时候为什么？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q047",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "Qt信号与槽/连接方式？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q048",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "Qt有些常见的窗口部件？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q049",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "Qt的一般用什么设计模式：遵循什么设计模式，？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q050",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "ui跟逻辑分明有哪些方式：有听过nvc/nvp嘛？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q051",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "有交叉编译过Qt嘛？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q052",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "Ubuntu的交叉编译链？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q053",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "c++基类的虚析构？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q054",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "什么是动态绑定，什么是静态绑定？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q055",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "c++11的新特性？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q056",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "虚函数参数列表可不可以给默认参数，实际上会造成什么现象，？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q057",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "怎么定义为原子变量，怎么赋值和取值，？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q058",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "WiFi模块靠什么协议实现通信？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q059",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "多个传感器采集数据是否出现其他传感器不采集，如何解决？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q060",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "USART，i2c，spi通信协议有何不同？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q061",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "rtos的核心和特点，rots的死锁是什么？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q062",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "rtos任务之间如何实现通信？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q063",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "freertos的任务调度有哪些？如何使用？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q064",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "关于任务优先级和中断优先级，你是如何分配它们的？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q065",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "设计单片机产品或程序用到了按键功能时，如何进行按键的消抖？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q066",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "mqtt的三种发布消息的服务质量QoS0,1,2是怎样的解释一下？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q067",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "c语言中列表是以怎样的形式存储数据的？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q068",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "spi和i2c的多从机设备是怎样控制发送数据给哪台从设备的？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q069",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "oled和单片机通过什么通信协议连接起来？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q070",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "I2C通信协议？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q071",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "sqlite的数据类型，它的特点是什么？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q072",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "Fatfs是什么？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q073",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "ADC模数的工作原理？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q074",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "按键点灯的一些代码编写步骤？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q075",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "数码管的一个共阴，共阳？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q076",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "数据库的一些数据类型？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q077",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "介绍一下Qt的信号与槽机制？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q078",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "BFS是什么，熟悉的排序方法有什么？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q079",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "stm32工作频率，内核？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q080",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "定时器的工作原理？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q081",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "spi的工作原理？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q082",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "c语言static修饰符的作用？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q083",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "介绍一下链表？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q084",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "SQList数据的读写存储怎么实现的？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q085",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "SQLite数据库为什么用在嵌入式平台上用的比较多是什么原因？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q086",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "解释一下c语言程序代码中堆和栈的区别是什么样的？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q087",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "解释一下malloc函数是分配在堆上还是分配在栈上？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q088",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "在16位的机器中sizeof（int）的值是多少？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q089",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "dht11怎么接收数据的？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q090",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "代码是怎么写的？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q091",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "协议部分有哪些核心代码？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q092",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "实现什么功能？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q093",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "之前做过的项目有什么问题怎么解决的？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  },
  {
    "id": "q094",
    "source": "面试问题总结",
    "category": "补充题单",
    "question": "用的什么芯片？",
    "answer": "这道题来自补充题单，原文档暂未提供标准答案。可以先按自己的项目经验回答，再补充到题库里。"
  }
];
