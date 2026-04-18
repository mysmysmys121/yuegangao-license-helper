// 申请条件和资料数据
const applicationData = {
    1: {
        condition: '广东省内注册法人代表企业，上年度纳税额超过100万元。',
        documents: [
            '企业执照副本原件',
            '2021年至2025年度完税证明每年各一份',
            '车辆登记证原件',
            '车辆行驶证',
            '司机（可用3位）身份证',
            '港澳通行证',
            '国内驾驶证',
            '香港驾驶证正背面复印件',
            '公司负责人联系电话及司机联系电话',
            '公司负责人邮箱'
        ]
    },
    2: {
        condition: '投资在广东省内的企业纳税额超过15万元，申请按纳税金额排名，纳税额度排名越高的优先取得车牌。',
        documents: []
    },
    3: {
        condition: '投资在广东省的企业已经取得广东省高新企业技术证书。',
        documents: []
    },
    4: {
        condition: '全国人大代表和政协代表、广东省内地级市政协代表、持有优才粤A卡人士。',
        documents: []
    }
};

// 口岸数据
const ports = [
    { name: '深圳湾', available: true },
    { name: '莲塘', available: true },
    { name: '沙头角', available: true },
    { name: '皇岗', available: false, note: '未开放，预计2026年下半年' }
];

// DOM元素
const identityBtns = document.querySelectorAll('.identity-btn');
const resultContent = document.getElementById('result-content');
const resultSection = document.getElementById('result-section');

// 初始化事件监听器
function initEventListeners() {
    identityBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            displayResult(id);
            // 平滑滚动到结果显示区
            resultSection.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// 显示结果
function displayResult(id) {
    const data = applicationData[id];
    if (!data) return;

    // 构建结果HTML
    let resultHTML = `
        <div class="result-card">
            <div>
                <h3><i class="fas fa-check-circle"></i>条件摘要</h3>
                <div class="condition-box">
                    <p>${data.condition}</p>
                </div>
            </div>

            <div>
                <h3><i class="fas fa-map-marker-alt"></i>可选口岸</h3>
                <ul class="port-list">
                    ${ports.map(port => `
                        <li class="port-item ${!port.available ? 'unavailable' : ''}">
                            ${port.name}
                            ${!port.available ? `<span>${port.note}</span>` : ''}
                        </li>
                    `).join('')}
                </ul>
                <div class="bridge-option">
                    <i class="fas fa-bridge"></i>
                    <span>可再申请港珠澳大桥口岸车牌</span>
                </div>
            </div>
    `;

    // 如果有资料清单，添加到HTML
    if (data.documents && data.documents.length > 0) {
        resultHTML += `
            <div>
                <h3><i class="fas fa-file-alt"></i>所需资料清单</h3>
                <ul class="document-list">
                    ${data.documents.map(doc => `
                        <li class="document-item">
                            <i class="fas fa-file"></i>
                            ${doc}
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }

    // 添加重置按钮
    resultHTML += `
        <button class="reset-btn" onclick="resetResult()">
            <i class="fas fa-redo"></i> 重置
        </button>
    `;

    resultHTML += `</div>`;

    // 更新结果内容
    resultContent.innerHTML = resultHTML;
}

// 重置结果
function resetResult() {
    resultContent.innerHTML = '<p class="initial-message">请选择您的身份</p>';
}

// 初始化
function init() {
    initEventListeners();
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);